import React from "react";
import "./style.css";
import footerLogo from "../../../assets/images/logo.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="inner">
        <div className="footer-top">
          <div className="f-menu-group">
            <div className="f-menu">
              <h3>ABOUT US</h3>
              <ul>
                <li>About Porter</li>
                <li>Store</li>
              </ul>
            </div>
            <div className="f-menu">
              <h3>MY ORDER</h3>
              <ul>
                <li>주문조회</li>
                <li>교환/환불 정책</li>
              </ul>
            </div>
            <div className="f-menu">
              <h3>MY ACCOUNT</h3>
              <ul>
                <li>회원가입</li>
                <li>회원정보수정</li>
              </ul>
            </div>
            <div className="f-menu">
              <h3>HELP</h3>
              <ul>
                <li>Q&A</li>
                <li>FAQ</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div className="f-menu">
              <h3>CUSTOMER CARE</h3>
              <ul>
                <li>개인정보취급방침</li>
                <li>이용약관</li>
              </ul>
            </div>
          </div>
          <div className="f-sns">
            <a href="#">
              <i className="xi-youtube-play"></i>
            </a>
            <a href="#">
              <i className="xi-instagram"></i>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="f-info">
            <p>
              (주)스타럭스 대표이사 : 안종훈 사업자등록번호 : 120-86-24028
              통신판매업등록번호 : 서울 강남 - 4364호
            </p>
            <p>
              본사 : 06155 서울시 강남구 삼성로 561 고객센터 02-540-1935 E-Mail
              : porter@starluxe.co.kr
            </p>
            <p>개인정보보호책임자 : EC팀 추보람 팀장 tjjung@starluxe.co.kr</p>
            <p className="copy">
              Copyright (c) 2025 YOSHIDA & CO., LTD. ALL RIGHTS RESERVED
            </p>
          </div>
          <div className="f-logo">
            <img src={footerLogo} alt="YOSHIDA & COMPANY KOREA" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
