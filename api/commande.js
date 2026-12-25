module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  const { title, message } = req.body;
  const results = await Promise.all(process.env.TG_CHATS.split(",").map(id =>
    fetch(`https://api.telegram.org/bot${process.env.TG_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: id.trim(), text: title + "\n\n" + message })
    })
  ));
  res.status(results.some(r => r.ok) ? 200 : 502).end();
};