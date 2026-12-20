# ODEX STUDIOS

Chat web profesional estilo ChatGPT, conectado a la API de Groq.  
Diseño oscuro con acentos amarillos, responsive y listo para desplegar en Render.

## Características

- Pantalla de bienvenida: pide tu nombre y lo recuerda en el navegador.
- Conversaciones con historial guardado en `localStorage`.
- Crear, cambiar y borrar chats.
- Cambiar el nombre de perfil en cualquier momento.
- IA real a través de Groq (la clave nunca se expone en el navegador).
- Diseño adaptable a PC, tablet y móvil.
- Indicadores de estado de conexión y errores claros.

## Estructura del proyecto

```
├── package.json
├── package-lock.json
├── server.js
├── render.yaml
├── README.md
├── .gitignore
└── public/
    ├── index.html
    ├── styles.css
    ├── app.js
    └── icon.svg
```

## Requisitos

- Node.js 18 o superior
- Una API key de Groq (gratuita en [console.groq.com](https://console.groq.com))

## Desarrollo local

```bash
npm install
export GROQ_API_KEY=tu_clave_aqui
npm start
```

Abre: http://localhost:3000

Modelo opcional:

```bash
export GROQ_MODEL=llama-3.1-8b-instant
```

## Despliegue en Render (importante)

### Opción A – Web Service manual

1. Sube **todo** el contenido de este ZIP a un repositorio de GitHub  
   (package.json, package-lock.json, server.js, public/, etc. en la **raíz** del repo).

2. En [Render](https://render.com) → **New** → **Web Service**.

3. Conecta el repositorio.

4. Configura exactamente así:

| Campo | Valor |
|-------|--------|
| **Runtime** | Node |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Root Directory** | *(déjalo vacío)* |

5. En **Environment** añade:

| Key | Value |
|-----|--------|
| `GROQ_API_KEY` | tu clave de Groq (marca como secret) |
| `NODE_VERSION` | `20` *(opcional pero recomendado)* |

6. Pulsa **Deploy**.

### Opción B – Con render.yaml (Blueprint)

Si subes el archivo `render.yaml` incluido, Render puede detectar la configuración automáticamente.  
Aun así, tendrás que añadir manualmente el valor de `GROQ_API_KEY` en Environment.

### Si sigue fallando con "Cannot find module 'express'"

- Comprueba que en el repositorio de GitHub exista `package.json` **en la raíz** (no dentro de una subcarpeta).
- En Render → Settings → Build & Deploy:
  - Build Command debe ser exactamente: `npm install`
  - Start Command debe ser exactamente: `npm start`
- Borra el servicio y créalo de nuevo si el Root Directory estaba mal.
- En Logs de Build debe aparecer algo como `added XX packages`.

## Notas

- El historial de chats se guarda solo en el navegador (`localStorage`).
- Nunca subas tu `GROQ_API_KEY` a GitHub.
- La clave se usa únicamente en el servidor.

## Licencia

Proyecto de uso personal / educativo.  
ODEX STUDIOS © 2026
