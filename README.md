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
odex-studios/
├── package.json
├── server.js
├── README.md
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

1. Clona o descarga este repositorio.
2. En la carpeta del proyecto ejecuta:

```bash
npm install
```

3. Define la variable de entorno (en Linux/macOS):

```bash
export GROQ_API_KEY=tu_clave_aqui
```

En Windows (PowerShell):

```powershell
$env:GROQ_API_KEY="tu_clave_aqui"
```

4. Arranca el servidor:

```bash
npm start
```

5. Abre en el navegador: [http://localhost:3000](http://localhost:3000)

### Modelo de IA (opcional)

Por defecto se usa `llama-3.3-70b-versatile`.  
Puedes cambiarlo con:

```bash
export GROQ_MODEL=llama-3.1-8b-instant
```

Otros modelos válidos en Groq: `openai/gpt-oss-20b`, `llama-3.3-70b-versatile`, `llama-3.1-8b-instant`, etc.

## Despliegue en Render

1. Sube este proyecto a un repositorio de GitHub.
2. En [Render](https://render.com) crea un **Web Service**.
3. Conecta el repositorio.
4. Configuración recomendada:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Root Directory:** déjalo vacío
5. En **Environment** añade la variable secreta:
   - `GROQ_API_KEY` = tu clave de Groq
   - (Opcional) `GROQ_MODEL` = el modelo que quieras usar
6. Despliega. Cuando el servicio esté **Live**, abre la URL que te da Render.

## Notas importantes

- El historial de chats se guarda **solo en el navegador** (`localStorage`). No se sincroniza entre dispositivos ni se almacena en el servidor.
- Si borras los datos del sitio o usas otro navegador, el historial local se pierde.
- Nunca subas tu `GROQ_API_KEY` a GitHub. Úsala únicamente como variable de entorno en Render o en tu máquina local.
- La clave se usa exclusivamente en el servidor (`server.js`). El frontend solo llama a `/api/chat`.

## Licencia

Proyecto de uso personal / educativo.  
ODEX STUDIOS © 2026
