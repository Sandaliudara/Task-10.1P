export default function Hero() {
  return (
    <div style={{
      height: 260,
      borderRadius: 12,
      overflow: "hidden",
      border: "2px solid #222",
      margin: "8px 0 16px"
    }}>
      <img
        src="/images/hero.jpg"            
        alt="DEV@Deakin hero"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
  );
}

