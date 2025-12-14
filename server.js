import express from "express";
import fetch from "node-fetch";

const app = express();

app.get("/proxy", async (req, res) => {
  try {
    const target = req.query.url;
    if (!target) return res.status(400).send("Missing ?url=");
    if (!/^https:\/\/www\.futbin\.com\//i.test(target))
      return res.status(400).send("Only futbin.com allowed");

    const r = await fetch(target, {
      redirect: "follow",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Accept": "text/html,application/xhtml+xml",
        "Accept-Language": "en-AU,en;q=0.9",
        "Referer": "https://www.futbin.com/"
      }
    });

    const text = await r.text();
    res.status(r.status).set("Content-Type", "text/html; charset=utf-8").send(text);
  } catch (e) {
    res.status(500).send("ERR: " + e.message);
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("listening on", port));
