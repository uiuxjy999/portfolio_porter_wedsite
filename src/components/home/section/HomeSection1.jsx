import React from "react";
import { Link } from "react-router-dom";
import "./style.css";
import bag1 from "../../../assets/images/bag_01.jpg";
import bag2 from "../../../assets/images/bag_02.jpg";
import bag3 from "../../../assets/images/bag_03.jpg";
import bag4 from "../../../assets/images/bag_04.jpg";

function HomeSection1() {
  return (
    <section className="recommend-section">
      <div className="inner">
        <div className="title-box">
          <h2 className="sec-title">RECOMMEND</h2>
          <p className="sec-desc">Introduce Popular Items</p>
        </div>
        <ul className="product-list">
          <li>
            <Link to="/sub1">
              <div className="img-box">
                <img src={bag1} alt="TANKER SHOULDER BAG" />
              </div>
              <p>TANKER SLING BAG W zip</p>
            </Link>
          </li>
          <li>
            <Link to="/sub1">
              <div className="img-box">
                <img src={bag2} alt="TANKER BACKPACK" />
              </div>
              <p>FRAME SHOULDER BAG</p>
            </Link>
          </li>
          <li>
            <Link to="/sub1">
              <div className="img-box">
                <img src={bag3} alt="TANKER BOSTON BAG" />
              </div>
              <p>HOWL 2WAY BOSTON BAG MINI</p>
            </Link>
          </li>
          <li>
            <Link to="/sub1">
              <div className="img-box">
                <img src={bag4} alt="TANKER TOTE BAG" />
              </div>
              <p>FRAME 2WAY HELMET BAG</p>
            </Link>
          </li>
        </ul>
        <div className="view-more">
          <Link to="/sub1">
            <button>VIEW MORE</button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomeSection1;
