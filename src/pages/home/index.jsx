import React from "react";
import "./style.css";
import HomeVisual from "../../components/home/visual/HomeVisual";
import HomeSection1 from "../../components/home/section/HomeSection1";
import HomeSection2 from "../../components/home/section2/HomeSection1";

function Home() {
  return (
    <div className="home-page">
      <HomeVisual />
      <HomeSection1 />
      <HomeSection2 />
    </div>
  );
}

export default Home;
