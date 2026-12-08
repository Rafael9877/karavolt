// api/yt.js: busca de vídeos no YouTube pelo servidor. A chave fica na variável YT_KEY do Vercel.
module.exports = async (req, res) => {
  const q = String((req.query && req.query.q) || "").trim().slice(0, 120);
  const key = process.env.YT_KEY;
  if (!key) return res.status(503).json({ error: "O servidor ainda não tem a chave do YouTube (variável YT_KEY no Vercel)." });
  if (!q) return res.status(400).json({ error: "Digite o nome da música." });
  try {
    const url = "https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=6&q=" + encodeURIComponent(q + " audio") + "&key=" + encodeURIComponent(key);
    const r = await fetch(url);
    const j = await r.json();
    if (!r.ok) return res.status(r.status).json({ error: (j.error && j.error.message) || "O YouTube recusou a busca." });
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json({ items: (j.items || []).map(it => ({ id: it.id.videoId, title: it.snippet.title })) });
  } catch (e) {
    return res.status(502).json({ error: "Não consegui falar com o YouTube agora." });
  }
};
