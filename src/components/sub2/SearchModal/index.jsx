import React from "react";
import "./style.css";

function SearchModal({
  isOpen,
  onClose,
  searchTerm,
  setSearchTerm,
  filteredProducts,
  onSelect,
}) {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>상품 검색</h3>
          <button className="close-btn" onClick={onClose}>
            <i className="xi-close"></i>
          </button>
        </div>
        <div className="modal-search-bar">
          <input
            type="text"
            placeholder="찾으시는 상품명을 입력하세요"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <i className="xi-search"></i>
        </div>
        <ul className="modal-product-list">
          {filteredProducts.map((product) => (
            <li key={product.id} onClick={() => onSelect(product.name)}>
              <img src={product.img} alt={product.name} />
              <span>{product.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export default SearchModal;
