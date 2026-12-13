import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json({ limit: "12mb" }));
app.use(express.static("public"));

const port = process.env.PORT || 3000;

function requireConfig(...names) {
  const missing = names.filter((name) => !process.env[name]);
  if (missing.length) {
    const error = new Error(`Configuration manquante : ${missing.join(", ")}`);
    error.status = 503;
    throw error;
  }
}

app.post("/api/chat", async (req, res) => {
  try {
    requireConfig("AI_API_URL", "AI_API_KEY", "AI_MODEL");
    const { messages } = req.body;
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Ajoute un message pour commencer." });
    }

    // Adapt this request/response mapping to the provider's documented API.
    const response = await fetch(process.env.AI_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.AI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL,
        messages
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || data.message || "Le fournisseur IA a refusé la requête."
      });
    }

    const answer =
      data.choices?.[0]?.message?.content ??
      data.output_text ??
      data.response ??
      null;

    if (!answer) {
      return res.status(502).json({
        error: "Réponse reçue, mais format inconnu. Adapte le serveur à l'API du fournisseur."
      });
    }
    res.json({ answer });
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message || "Erreur serveur." });
  }
});

app.post("/api/image", async (_req, res) => {
  res.status(501).json({
    error: "Le générateur d'images n'est pas encore branché. Choisis un fournisseur qui autorise explicitement le contenu demandé, puis ajoute son intégration dans server.js."
  });
});

app.post("/api/video", async (_req, res) => {
  res.status(501).json({
    error: "Le générateur vidéo n'est pas encore branché. Choisis un fournisseur qui autorise explicitement le contenu demandé, puis ajoute son intégration dans server.js."
  });
});

app.listen(port, () => {
  console.log(`IA Libre 18+ disponible sur http://localhost:${port}`);
});
