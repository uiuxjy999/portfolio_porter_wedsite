import React from "react";
import { Link } from "react-router-dom";
import "./style.css";
import logo from "../../../assets/images/logo.png";

function Header() {
  return (
    <>
      <div className="header-top">
        <div className="inner">
          <h1 className="logo">
            <Link to="/">
              <img src={logo} alt="YOSHIDA PORTER" />
              <span>YOSHIDA PORTER</span>
            </Link>
          </h1>
          <ul className="top-menu">
            <li>Join</li>
            <li>Login</li>
            <li>Cart(0)</li>
          </ul>
        </div>
      </div>

      <nav className="nav">
        <div className="inner">
          <ul className="gnb">
            <li>
              <Link to="/sub1">PRODUCT</Link>
            </li>
            <li>
              <Link to="/">COLLABORATION</Link>
            </li>
            <li>
              <Link to="/">JOURNAL</Link>
            </li>
            <li>
              <Link to="/">ABOUT</Link>
            </li>
            <li>
              <Link to="/">STORE</Link>
            </li>
          </ul>
          <div className="search-bar">
            <i className="xi-search"></i>
            <input type="text" placeholder="Search" />
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;
