import React from "react";
import "./style.css";

function ProductGuide({ currentPage, setCurrentPage }) {
  return (
    <div className="pagination-container">
      <button className="page-arrow">
        <i className="xi-angle-left"></i>
      </button>
      <ul className="page-list">
        {[1, 2, 3, 4, 5].map((num) => (
          <li
            key={num}
            className={`page-num ${currentPage === num ? "active" : ""}`}
            onClick={() => setCurrentPage(num)}
          >
            {num}
          </li>
        ))}
        <li className="page-dots">...</li>
      </ul>
      <button className="page-arrow">
        <i className="xi-angle-right"></i>
      </button>
    </div>
  );
}

export default ProductGuide;
