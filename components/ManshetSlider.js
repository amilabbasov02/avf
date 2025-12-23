"use client";
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, A11y, Autoplay } from "swiper/modules";
import styles from "./ManshetSlider.module.css";

import 'swiper/css';
import 'swiper/css/pagination';

const slides = [
  {
    title: "AZƏRBAYCAN VOLEYBOL FEDERASIYASI",
    link: "#",
    image: "/img/manshet.png",
  },
  {
    title: "MİLLİ KOMANDALARIMIZ",
    link: "#",
    image: "/img/manshet.png",
  },
  {
    title: "YÜKSƏK LİQA OYUNLARI",
    link: "#",
    image: "/img/manshet.png",
  },
];

const ManshetSlider = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <div className={` ${styles.sliderContainer}  `}>
      <Swiper
        modules={[Pagination, A11y, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        className="manshetSwiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className={styles.slide}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className={styles.overlay}></div>
              <div className={`${styles.content} container`}>
                <h1 className={styles.title}>{slide.title}</h1>
                <a href={slide.link} className={styles.link}>
                  ƏTRAFLI OXU <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M7.43935 5.64642L3.14645 1.35353L3.85356 0.646423L8.14645 4.93932C8.15287 4.94573 8.15928 4.95214 8.16569 4.95855C8.31565 5.10845 8.46139 5.25413 8.56541 5.39047C8.68268 5.54417 8.7929 5.74314 8.7929 5.99998C8.7929 6.25681 8.68268 6.45579 8.56541 6.60949C8.46139 6.74582 8.31566 6.89149 8.16571 7.04139C8.1593 7.0478 8.15288 7.05421 8.14645 7.06064L3.85356 11.3535L3.14645 10.6464L7.43935 6.35353C7.61601 6.17687 7.71219 6.07919 7.77039 6.0029C7.77115 6.00191 7.77189 6.00093 7.77261 5.99998C7.77189 5.99902 7.77115 5.99804 7.77039 5.99705C7.71219 5.92077 7.61601 5.82309 7.43935 5.64642Z" fill="white"/>
                  </svg>
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ManshetSlider;