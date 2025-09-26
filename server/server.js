import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sgMail from "@sendgrid/mail";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

app.use(cors({ origin: true }));
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ ok: true });
});

// Newsletter subscribe endpoint
app.post("/api/subscribe", async (req, res) => {
  try {
    const email = (req.body?.email || "").trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ ok: false, error: "Invalid email" });
    }

    await sgMail.send({
      to: email,
      from: process.env.FROM_EMAIL,
      subject: "Welcome to DEV@Deakin!",
      html: `
        <h2>Welcome 👋</h2>
        <p>Thanks for subscribing to our daily insider newsletter.</p>
        <p>— DEV@Deakin Team</p>
      `,
    });

    res.json({ ok: true, message: "Welcome email sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: "Failed to send email" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
