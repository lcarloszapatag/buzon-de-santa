# 🎅 Buzón de Santa con Gemini AI

Aplicación web construida con **Node.js (Express)** que permite enviar cartas a Santa Claus y recibir respuestas personalizadas generadas con **Google Gemini** (`gemini-2.5-flash-lite` por defecto para mantener un consumo bajo). Incluye animación de nieve y soporte para mascota personalizada en `public/`.

## 📋 Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior (recomendado v20+ o v22+).
- [Git](https://git-scm.com/) instalado.
- Una API key de [Google AI Studio](https://aistudio.google.com/) (tiene capa gratuita).

## 🚀 Cómo clonar y ejecutar en local

### 1. Clona el repositorio

```bash
git clone [https://github.com/lcarloszapatag/buzon-de-santa.git](https://github.com/lcarloszapatag/buzon-de-santa.git) && cd buzon-de-santa
cd santa-mailbox
```

### 2. Instala las dependencias

```bash
npm install
```

### 3. Configura tu API key de Gemini y arranca el servidor

Define la variable `GEMINI_API_KEY` en tu terminal antes de iniciar la app:

**Windows (PowerShell):**
```powershell
$env:GEMINI_API_KEY="TU_API_KEY_AQUI"
$env:GEMINI_MODEL="gemini-2.5-flash-lite"
npm start
```

**Windows (CMD):**
```cmd
set GEMINI_API_KEY=TU_API_KEY_AQUI
set GEMINI_MODEL=gemini-2.5-flash-lite
npm start
```

**Linux / macOS / Git Bash:**
```bash
export GEMINI_API_KEY="TU_API_KEY_AQUI"
export GEMINI_MODEL="gemini-2.5-flash-lite"
npm start
```

> **Nota:** `GEMINI_MODEL` es opcional. Si no lo defines, el servidor usa `gemini-2.5-flash-lite` por defecto. También puedes usar `gemini-2.5-flash`.

### 4. Abre la aplicación

Entra a `http://localhost:8080` en tu navegador, llena el formulario y envía tu carta.

Para detener el servidor, presiona **`Ctrl + C`** en la terminal.

## 📁 Estructura del proyecto

```text
santa-mailbox/
├── public/
│   ├── index.html       # Frontend y animación de nieve
│   └── cody-santa.png   # Imagen de la mascota (512×512 px recomendado)
├── server.js            # Servidor Express e integración con Gemini
├── package.json         # Dependencias y scripts
├── Dockerfile           # Configuración para despliegue en contenedor
├── .gitignore
└── README.md
```

## ☁️ Despliegue opcional en Google Cloud Run

Si deseas publicarla en Google Cloud Run con tu propia cuenta:

```bash
gcloud run deploy santa-mailbox \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY="TU_API_KEY_AQUI",GEMINI_MODEL="gemini-2.5-flash-lite"
```

## 🔐 Seguridad

Nunca subas tu `GEMINI_API_KEY` al código fuente ni a GitHub. Pásala siempre mediante variables de entorno locales o de tu plataforma de despliegue.