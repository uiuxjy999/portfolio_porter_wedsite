import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./style.css";

import banner1 from "../../../assets/images/main_banner_01.jpg";
import banner2 from "../../../assets/images/main_banner_02.jpg";
import banner3 from "../../../assets/images/main_banner_03.jpg";

function HomeVisual() {
  return (
    <section className="visual">
      <div className="inner">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          className="mySwiper"
        >
          <SwiperSlide>
            <img src={banner1} alt="메인 배너 1" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={banner2} alt="메인 배너 2" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={banner3} alt="메인 배너 3" />
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
}

export default HomeVisual;
