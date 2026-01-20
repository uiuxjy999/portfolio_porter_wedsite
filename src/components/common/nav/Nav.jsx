import React from "react";
import { Link } from "react-router-dom";
import "./style.css";
import iconHeart from "../../../assets/images/icon_heart.png";
import iconCart from "../../../assets/images/icon_cart.png";
import iconSeen from "../../../assets/images/icon_seen.png";
import iconRestock from "../../../assets/images/icon_restock.png";

function Nav({ cartCount, likeCount }) {
  const goToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  return (
    <aside className="floating-menu">
      <ul>
        <li>
          <Link to="/sub2?tab=cart">
            <div className="icon-wrap">
              <img src={iconCart} alt="CART" />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </div>
            <span>CART</span>
          </Link>
        </li>
        <li>
          <Link to="/sub2?tab=wish">
            <div className="icon-wrap">
              <img src={iconHeart} alt="LIKE" />
              {likeCount > 0 && <span className="cart-badge">{likeCount}</span>}
            </div>
            <span>LIKE</span>
          </Link>
        </li>
        <li>
          <Link to="/sub2?tab=recent">
            <img src={iconSeen} alt="SEEN" />
            <span>SEEN</span>
          </Link>
        </li>
        <li>
          <Link to="/sub2?tab=reorder">
            <img src={iconRestock} alt="REORDER" />
            <span>REORDER</span>
          </Link>
        </li>

        <li className="arrow-btn" onClick={goToTop}>
          <i className="xi-angle-up"></i>
        </li>
        <li className="arrow-btn" onClick={goToBottom}>
          <i className="xi-angle-down"></i>
        </li>
      </ul>
    </aside>
  );
}

export default Nav;
