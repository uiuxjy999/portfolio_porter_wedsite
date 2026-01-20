import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./components/common/header/Header";
import Footer from "./components/common/footer/Footer";
import Home from "./pages/home/index";
import Nav from "./components/common/nav/Nav";
import Sub1 from "./pages/sub1/index";
import Sub2 from "./pages/sub2/index";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [likeCount, setLikeCount] = useState(0);

  const addToCart = (qty) => {
    setCartCount(cartCount + qty);
  };

  const addToLike = (isLiked) => {
    setLikeCount((prev) => (isLiked ? prev + 1 : prev - 1));
  };

  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <Nav cartCount={cartCount} likeCount={likeCount} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/sub1"
            element={<Sub1 addToCart={addToCart} addToLike={addToLike} />}
          />
          <Route path="/sub2" element={<Sub2 />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
