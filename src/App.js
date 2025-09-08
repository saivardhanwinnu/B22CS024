import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ShortenerPage from "./pages/shortenerpage";
import StatsPage from "./pages/statspage";
import RedirectPage from "./pages/Redirectpage";

function App() {
  const [urls, setUrls] = useState([]);
  const [stats, setStats] = useState([]);

  const handleShorten = (urlObj) => {
    setUrls((prev) => [...prev, urlObj]);
  };

  const addClick = (shortcode) => {
    const clickData = {
      shortcode,
      clicks: 1,
      timestamp: new Date().toLocaleString(),
      source: document.referrer || "Direct",
      location: "India", // normally you'd fetch this via IP API
    };
    setStats((prev) => [...prev, clickData]);
  };

  return (
    <Router>
      <nav style={{ padding: "1rem", background: "#1976d2", color: "white" }}>
        <Link to="/" style={{ color: "white", marginRight: "1rem" }}>Shortener</Link>
        <Link to="/stats" style={{ color: "white" }}>Statistics</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ShortenerPage onShorten={handleShorten} urls={urls} />} />
        <Route path="/stats" element={<StatsPage stats={stats} />} />
        <Route path="/:shortcode" element={<RedirectPage urls={urls} addClick={addClick} />} />
      </Routes>
    </Router>
  );
}

export default App;
