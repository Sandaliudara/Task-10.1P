import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ loading: false, msg: "", error: "" });

  const subscribe = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, msg: "", error: "" });

    try {
      const value = email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setStatus({ loading: false, msg: "", error: "Please enter a valid email." });
        return;
      }

      const res = await fetch("http://localhost:5001/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });

      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Failed to subscribe.");

      setEmail("");
      setStatus({ loading: false, msg: "Welcome email sent ✅ Check your inbox.", error: "" });
      // optional: alert("Thanks! A welcome email has been sent.");
    } catch (err) {
      setStatus({ loading: false, msg: "", error: err.message || "Something went wrong." });
    }
  };

  return (
    <footer style={{ marginTop: 40 }}>
      {/* Newsletter signup */}
      <form
        onSubmit={subscribe}
        style={{
          padding: 12,
          background: "#e9e9e9",
          borderRadius: 8,
          marginBottom: 8,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
        aria-label="Newsletter signup"
      >
        <strong style={{ marginRight: 10 }}>SIGN UP FOR OUR DAILY INSIDER</strong>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: 6, borderRadius: 6, border: "1px solid #bbb", minWidth: 260 }}
        />

        <button
          type="submit"
          disabled={status.loading}
          style={{ marginLeft: 8, padding: "6px 12px", borderRadius: 6, border: "1px solid #bbb", background: "#fff", cursor: "pointer" }}
        >
          {status.loading ? "Submitting..." : "Subscribe"}
        </button>

        {status.msg && (
          <span style={{ marginLeft: 12, fontWeight: 600, color: "green" }}>{status.msg}</span>
        )}
        {status.error && (
          <span style={{ marginLeft: 12, fontWeight: 600, color: "crimson" }}>{status.error}</span>
        )}
      </form>

      {/* Existing footer links */}
      <div
        style={{
          background: "#2c8a8a",
          color: "white",
          borderRadius: 8,
          padding: 18,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
          textAlign: "left",
        }}
      >
        <div>
          <h4>Explore</h4>
          <div>Home</div>
          <div>Questions</div>
          <div>Articles</div>
          <div>Tutorials</div>
        </div>
        <div>
          <h4>Support</h4>
          <div>FAQs</div>
          <div>Help</div>
          <div>Contact Us</div>
        </div>
        <div>
          <h4>Stay connected</h4>
          <div>📘 Facebook &nbsp; 🐦 Twitter &nbsp; 📸 Instagram</div>
        </div>
        <div style={{ gridColumn: "1 / -1", textAlign: "center", opacity: 0.9, marginTop: 6 }}>
          DEV@Deakin 2025 • Privacy Policy • Terms • Code of Conduct
        </div>
      </div>
    </footer>
  );
}
