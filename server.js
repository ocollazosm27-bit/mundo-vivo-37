const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const publicPath = path.join(__dirname, "public");

app.use(express.json({ limit: "120kb" }));
app.use(express.static(publicPath));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    configured: Boolean(process.env.GROQ_API_KEY),
    model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.GROQ_API_KEY) {
      return res.status(503).json({
        error: "Falta configurar GROQ_API_KEY en las variables de entorno de Render."
      });
    }

    const messages = req.body && req.body.messages;
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 40) {
      return res.status(400).json({ error: "La conversación no es válida." });
    }

    const safeMessages = messages
      .filter(
        (m) =>
          m &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0
      )
      .map((m) => ({
        role: m.role,
        content: String(m.content).slice(0, 10000)
      }));

    if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== "user") {
      return res.status(400).json({ error: "Escribe un mensaje para comenzar." });
    }

    const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "Eres ODEX STUDIOS, un asistente de inteligencia artificial útil, claro, amable y profesional. Responde siempre en el idioma del usuario. Sé conciso cuando sea apropiado y explica paso a paso cuando haga falta. Nunca inventes haber realizado acciones externas que no puedes hacer."
          },
          ...safeMessages
        ],
        temperature: 0.7,
        max_tokens: 2048
      })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const message =
        (data.error && data.error.message) ||
        `Groq respondió con estado ${response.status}.`;
      return res.status(response.status >= 400 && response.status < 600 ? response.status : 502).json({
        error: message
      });
    }

    const answer =
      data.choices &&
      data.choices[0] &&
      data.choices[0].message &&
      data.choices[0].message.content;

    if (!answer) {
      return res.status(502).json({ error: "La IA no devolvió una respuesta." });
    }

    res.json({ reply: answer });
  } catch (error) {
    console.error("Error en /api/chat:", error.message || error);
    res.status(500).json({
      error: "No se pudo conectar con Groq. Inténtalo de nuevo en unos segundos."
    });
  }
});

// SPA fallback
app.get("*", (_req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`ODEX STUDIOS listo en el puerto ${PORT}`);
});
