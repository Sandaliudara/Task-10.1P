export default function Card({ item }) {
  return (
    <article style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12, width: 320 }}>
      <img src={item.img} alt={item.title} style={{ width: "100%", borderRadius: 8 }} />
      <h3 style={{ margin: "8px 0 4px" }}>{item.title}</h3>
      <p style={{ margin: 0, opacity: 0.8 }}>{item.desc}</p>
      <div style={{ marginTop: 8, fontSize: 14, opacity: 0.85 }}>
        ⭐ {item.rating} &nbsp; <strong>{item.author}</strong>
      </div>
    </article>
  );
}