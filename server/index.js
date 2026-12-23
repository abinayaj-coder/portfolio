import "dotenv/config";
import dns from "node:dns";
import express from "express";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();
app.set("trust proxy", 1);
app.use(express.json({ limit: "10kb" }));

const Message = mongoose.model("Message", new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, maxlength: 200, match: /^\S+@\S+\.\S+$/ },
  message: { type: String, required: true, trim: true, maxlength: 2000 },
}, { timestamps: true }));

async function sendAlert({ name, email, message }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: process.env.EMAIL_USER,
      reply_to: email,
      subject: "New message from your portfolio",
      text: `Name: ${name}
Email: ${email}

${message}`,
    }),
  });
  if (!res.ok) throw new Error(await res.text());
}

app.post("/api/contact", rateLimit({ windowMs: 15 * 60 * 1000, max: 5 }), async (req, res) => {
  try {
    const { name, email, message } = req.body;
    await Message.create({ name, email, message });
    res.status(201).json({ ok: true });

    // The message is already saved, so a mail error is only logged
    sendAlert({ name, email, message }).catch((e) => console.error("Email failed:", e.message));
  } catch (err) {
    const invalid = err.name === "ValidationError";
    if (!invalid) console.error(err);
    res.status(invalid ? 400 : 500).json({ ok: false });
  }
});

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "../client/dist");
app.use(express.static(dist));
app.get("*", (req, res) => res.sendFile(path.join(dist, "index.html")));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(process.env.PORT || 5000, () => console.log("Server running")))
  .catch((err) => { console.error("MongoDB connection failed:", err.message); process.exit(1); });