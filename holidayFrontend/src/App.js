import React, { useState } from "react";
import { useContent } from "./contexts/ContentContext";
import Header from "./components/Header";
import SearchForm from "./components/SearchForm";
import ResultsList from "./components/ResultsList";
import BookingModal from "./components/BookingModal";
import Footer from "./components/Footer";

const SAMPLE = [
  { id: "f1", type: "flight", title: "IndiGo — BLR → GOI", sub: "Non-stop • 2h 5m", price: "₹3,499", tags: ["Economy", "No baggage"] },
  { id: "f2", type: "flight", title: "Air India — BLR → GOI", sub: "1 stop • 3h 10m", price: "₹4,199", tags: ["Business", "Meals"] },
  { id: "h1", type: "hotel", title: "Sea View Resort, Goa", sub: "2 nights • 4★ • Breakfast included", price: "₹5,999", tags: ["Resort", "Pool"] },
  { id: "p1", type: "package", title: "Goa Weekend Getaway", sub: "Flight + Hotel • 3 days", price: "₹12,499", tags: ["Popular", "Save 15%"] },
  { id: "h2", type: "hotel", title: "Heritage Inn, Panaji", sub: "3 nights • 3★", price: "₹3,999", tags: ["Budget"] },
];

function App() {
  const { contentMap, loading, error } = useContent();
  const [results, setResults] = useState(SAMPLE);
  const [selected, setSelected] = useState(null);
  const [filters, setFilters] = useState({ type: "all" });

  const handleSearch = (query) => {
    const q = (query.destination || "").toLowerCase();
    const filtered = SAMPLE.filter(
      (s) => s.title.toLowerCase().includes(q) || s.sub.toLowerCase().includes(q)
    );
    setResults(filtered);
  };

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    if (newFilters.type && newFilters.type !== "all") {
      setResults(SAMPLE.filter((s) => s.type === newFilters.type));
    } else {
      setResults(SAMPLE);
    }
  };

  const handleBook = (item) => setSelected(item);
  const handleConfirm = (item, details) => {
    console.log("Booking confirmed", item, details);
    alert(`Booked: ${item.title} — ${item.price}`);
    setSelected(null);
  };

  return (
    <div className="hf-app">
      <Header />
      <main className="hf-main hf-container">
        <h2 className="hf-hero">{loading ? "Loading..." : error ? "Welcome Holidays" : contentMap["title1"] || "Find and book flights, hotels and holiday packages"}</h2>
        <SearchForm onSearch={handleSearch} onFilter={handleFilter} />
        <ResultsList items={results} onBook={handleBook} />
      </main>
      <BookingModal item={selected} onClose={() => setSelected(null)} onConfirm={handleConfirm} />
      <Footer />
    </div>
  );
}

export default App;
