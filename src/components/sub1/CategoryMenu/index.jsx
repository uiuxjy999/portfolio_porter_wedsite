import React from "react";
import "./style.css";

function CategoryMenu({
  isOpen,
  toggleMenu,
  categories,
  activeCategory,
  setActiveCategory,
  priceRange,
  setPriceRange,
}) {
  return (
    <aside className={`sidebar ${!isOpen ? "menu-close" : ""}`}>
      <div className="sidebar-top">
        <button className="hamburger-btn" onClick={toggleMenu}>
          <i className="xi-bars"></i>
        </button>
      </div>
      <div className="sidebar-content">
        <div className="filter-group">
          <h3 className="filter-title main-orange">PRODUCT</h3>
          <ul className="category-list">
            {categories.map((cat) => (
              <li key={cat.name}>
                <div
                  className={`cat-name ${activeCategory === cat.name ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat.name)}
                >
                  {cat.name}
                </div>
                {activeCategory === cat.name && (
                  <ul className="sub-category-list">
                    {cat.sub.map((subItem) => (
                      <li key={subItem}>{subItem}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="filter-group">
          <h3 className="filter-title main-orange">Color</h3>
          <div className="color-grid">
            {[
              { name: "Black", color: "#000000" },
              { name: "Navy", color: "#1F2A44" },
              { name: "Gray", color: "#6B6E72" },
              { name: "Olive", color: "#3B4A3F" },
              { name: "Khaki", color: "#7A8450" },
              { name: "Brown", color: "#5A3E2B" },
              { name: "Beige", color: "#C2B8A3" },
              { name: "White", color: "#FFFFFF", border: "0.5px solid #999" },
            ].map((c) => (
              <div className="color-item" key={c.name}>
                <span
                  className="chip"
                  style={{ backgroundColor: c.color, border: c.border }}
                ></span>
                <span>{c.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <h3 className="filter-title main-orange">Price Range</h3>
          <div className="price-slider">
            <div className="price-info">
              <span>₩10,000</span>
              <span>₩300,000+</span>
            </div>
            <input
              type="range"
              min="10000"
              max="300000"
              step="1000"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
            />
            <p className="current-price">
              ₩10,000 - ₩{Number(priceRange).toLocaleString()}+
            </p>
          </div>
        </div>
        <div className="sidebar-btns">
          <button className="reset-btn">초기화</button>
          <button className="view-items-btn">상품보기</button>
        </div>
      </div>
    </aside>
  );
}

export default CategoryMenu;
