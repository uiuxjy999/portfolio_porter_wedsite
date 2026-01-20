import React from "react";
import "./style.css";

function ProductItem({
  product,
  likedItems,
  onLikeClick,
  onOptionOpen,
  onReorderOpen,
}) {
  return (
    <li className={`product-card ${product.soldOut ? "is-soldout" : ""}`}>
      <div className="img-box">
        <img src={product.img} alt={product.name} />
        {product.soldOut && (
          <div
            className="soldout-overlay"
            onClick={() => onReorderOpen(product)}
          >
            Out of Stock
          </div>
        )}
        <div className="card-icons">
          <button className="icon-btn" onClick={() => onOptionOpen(product)}>
            <i className="xi-cart-o"></i>
          </button>
          <button
            className={`icon-btn ${likedItems[product.id] ? "active" : ""}`}
            onClick={() => onLikeClick(product.id)}
          >
            <i
              className={likedItems[product.id] ? "xi-heart" : "xi-heart-o"}
            ></i>
          </button>
        </div>
      </div>
      <div className="info-box">
        <p className="name">{product.name}</p>
        <p className="price">₩{product.price.toLocaleString()}</p>
      </div>
    </li>
  );
}

export default ProductItem;
