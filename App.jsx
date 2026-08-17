import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery 🌿</h1>

        <p>
          Welcome to Paradise Nursery, your one-stop destination for beautiful
          and healthy houseplants. Bring nature into your home with our
          collection of indoor plants that make your space fresh, peaceful,
          and beautiful.
        </p>

        <Link to="/products" className="get-started-btn">
          Get Started
        </Link>
      </div>
    </div>
  );
}

function Products() {
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Paradise Nursery Products 🌱</h1>
      <p>Welcome to our plant collection.</p>

      <Link to="/" className="get-started-btn">
        Back to Home
      </Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
