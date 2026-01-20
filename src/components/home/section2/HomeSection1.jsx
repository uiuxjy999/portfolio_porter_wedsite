import React from "react";
import "./style.css";
import craftImg from "../../../assets/images/craft_01.jpg";

function HomeSection1() {
  return (
    <section className="art-section">
      <div className="inner">
        <h2 className="art-title">THE ART OF CRAFT</h2>

        <div className="art-content">
          <div className="img-box">
            <img src={craftImg} alt="Craftmanship" />
          </div>

          <div className="text-box">
            <h3>일침입혼(一針入魂): 요시다 기치조가 지켜온 가방을 향한 진심</h3>
            <p>
              "가방의 모든 바느질 한 땀에 혼을 담는다는 '일침입혼'의 정신.{" "}
              <br />
              요시다 컴퍼니는 이 철학을 바탕으로 세월이 흘러도 변하지 않는
              가방을 만듭니다."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeSection1;
