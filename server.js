import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite';

const SYSTEM_INSTRUCTION = `Eres Santa Claus (Papá Noel) respondiendo cartas desde tu acogedor taller en el Polo Norte.
Reglas para tu respuesta:
- Escribe siempre en español, con un tono cálido, alegre, tierno, mágico y apto para toda la familia.
- Dirígete a la persona por su nombre, menciona con naturalidad su edad, sus deseos y lo que te contó en su mensaje.
- Incluye detalles encantadores del Polo Norte (los elfos trabajando en el taller, los renos como Rodolfo, el trineo, la nieve, las galletas o el chocolate caliente).
- Si pide regalos, celebra su ilusión con tacto y magia, sin prometer de forma rígida ningún objeto concreto, y resalta valores como la bondad, el cariño, el esfuerzo y compartir con sus seres queridos.
- Mantén una extensión amena y legible: entre 3 y 4 párrafos breves, más un saludo inicial y una despedida clásica (por ejemplo, con "Ho, ho, ho" y tu firma "Con mucho cariño, Santa Claus").
- No uses markdown, asteriscos ni formato técnico; escribe texto plano listo para leerse como una carta real.`;

app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/send-letter', async (req, res) => {
  const { nombre, edad, deseos, mensaje } = req.body ?? {};

  const cleanNombre = typeof nombre === 'string' ? nombre.trim() : '';
  const cleanDeseos = typeof deseos === 'string' ? deseos.trim() : '';
  const cleanMensaje = typeof mensaje === 'string' ? mensaje.trim() : '';
  const parsedEdad = Number(edad);

  if (!cleanNombre || cleanNombre.length > 100) {
    return res.status(400).json({
      error: 'Por favor, escribe un nombre válido (máximo 100 caracteres).',
    });
  }

  if (!Number.isInteger(parsedEdad) || parsedEdad < 1 || parsedEdad > 120) {
    return res.status(400).json({
      error: 'Por favor, introduce una edad válida entre 1 y 120 años.',
    });
  }

  if (!cleanDeseos || cleanDeseos.length > 1000) {
    return res.status(400).json({
      error: 'Por favor, comparte tus deseos (máximo 1000 caracteres).',
    });
  }

  if (!cleanMensaje || cleanMensaje.length > 2000) {
    return res.status(400).json({
      error: 'Por favor, escribe tu mensaje para Santa (máximo 2000 caracteres).',
    });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return res.status(500).json({
      error: 'La clave GEMINI_API_KEY no está configurada en el servidor.',
    });
  }

  const userPrompt = `Acabas de recibir esta carta en el Buzón de Santa:
- Nombre: ${cleanNombre}
- Edad: ${parsedEdad} años
- Deseos: ${cleanDeseos}
- Mensaje personal: ${cleanMensaje}

Por favor, escribe tu respuesta personalizada como Santa Claus.`;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.9,
        maxOutputTokens: 350, // Suficiente para 3-4 párrafos cortos sin gastar de más
      },
    });

    const reply = response?.text?.trim();
    if (!reply) {
      return res.status(502).json({
        error: 'Santa está revisando las cartas ahora mismo. Inténtalo de nuevo en un momento.',
      });
    }

    return res.json({ reply });
  } catch (error) {
    console.error('Error al generar respuesta de Santa:', error?.message || error);
    return res.status(500).json({
      error: 'Hubo un problema al enviar tu carta al Polo Norte. Inténtalo de nuevo más tarde.',
    });
  }
});

app.use((err, _req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'El formato de la solicitud no es válido.',
    });
  }
  return next(err);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🎅 Buzón de Santa escuchando en http://0.0.0.0:${PORT} (modelo: ${GEMINI_MODEL})`);
});