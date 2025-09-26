import Card from "./card";

export default function CardList({ items }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, minmax(220px, 1fr))",
      gap: 24,
      justifyItems: "center"
    }}>
      {items.map((it) => <Card key={it.id} item={it} />)}
    </div>
  );
}
