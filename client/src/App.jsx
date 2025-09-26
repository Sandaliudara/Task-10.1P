import Header from "./Components/Header";
import Hero from "./Components/Hero";
import SectionHeading from "./Components/SectionHeading";
import CardList from "./Components/CardList";
import Footer from "./Components/Footer";
import { articles, tutorials } from "./data";

export default function App() {
  const pill = { borderRadius: 999, padding: "10px 18px", border: "1px solid #bbb", background: "#eee" };

  return (
    <main style={{ fontFamily: "system-ui, Arial", lineHeight: 1.5, maxWidth: 1100, margin: "0 auto", padding: "1.25rem" }}>
      <Header />
      <Hero />

      <SectionHeading>Featured Articles</SectionHeading>
      <CardList items={articles} />
      <div style={{ textAlign: "center", marginTop: 14 }}>
        <button style={pill}>See all articles</button>
      </div>

      <SectionHeading>Featured Tutorials</SectionHeading>
      <CardList items={tutorials} />
      <div style={{ textAlign: "center", marginTop: 14 }}>
        <button style={pill}>See all tutorials</button>
      </div>

      <Footer />
    </main>
  );
}
