"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import styles from "./GameSlider.module.css";
import { Autoplay } from "swiper/modules";

const games = [
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team1: { name: "OIK", logo: "/img/oik_logo.png" },
    team2: { name: "NEFTÇİ", logo: "/img/neftci_logo.png" },
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA KİŞİLƏR",
    team1: { name: "XARI BÜLBÜL ŞUŞA", logo: "/img/xaribulbul_logo.png" },
    team2: { name: "MOIK", logo: "/img/moik_logo.png" },
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team1: { name: "MİLLİ AVİASİYA AKADEMİY...", logo: "/img/maa_logo.png" },
    team2: { name: "ABŞERON", logo: "/img/abseron_logo.png" },
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA KİŞİLƏR",
    team1: { name: "GƏNCƏ", logo: "/img/gence_logo.png" },
    team2: { name: "MUROV AZ TERMİNAL", logo: "/img/murov_logo.png" },
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA KİŞİLƏR",
    team1: { name: "NEFTÇİ", logo: "/img/neftci_logo.png" },
    team2: { name: "XARI BÜLBÜL LAÇIN", logo: "/img/xaribulbullacin_logo.png" },
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA KİŞİLƏR",
    team1: { name: "NEFTÇİ", logo: "/img/neftci_logo.png" },
    team2: { name: "XARI BÜLBÜL LAÇIN", logo: "/img/xaribulbullacin_logo.png" },
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA KİŞİLƏR",
    team1: { name: "NEFTÇİ", logo: "/img/neftci_logo.png" },
    team2: { name: "XARI BÜLBÜL LAÇIN", logo: "/img/xaribulbullacin_logo.png" },
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA KİŞİLƏR",
    team1: { name: "NEFTÇİ", logo: "/img/neftci_logo.png" },
    team2: { name: "XARI BÜLBÜL LAÇIN", logo: "/img/xaribulbullacin_logo.png" },
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA KİŞİLƏR",
    team1: { name: "NEFTÇİ", logo: "/img/neftci_logo.png" },
    team2: { name: "XARI BÜLBÜL LAÇIN", logo: "/img/xaribulbullacin_logo.png" },
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA KİŞİLƏR",
    team1: { name: "NEFTÇİ", logo: "/img/neftci_logo.png" },
    team2: { name: "XARI BÜLBÜL LAÇIN", logo: "/img/xaribulbullacin_logo.png" },
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA KİŞİLƏR",
    team1: { name: "NEFTÇİ", logo: "/img/neftci_logo.png" },
    team2: { name: "XARI BÜLBÜL LAÇIN", logo: "/img/xaribulbullacin_logo.png" },
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA KİŞİLƏR",
    team1: { name: "NEFTÇİ", logo: "/img/neftci_logo.png" },
    team2: { name: "XARI BÜLBÜL LAÇIN", logo: "/img/xaribulbullacin_logo.png" },
  },
];

const GameSlider = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; // veya bir yükleniyor göstergesi
  }

  return (
    <div className={styles.sliderSection}>
      <div className={styles.sliderWrapper}>
        <Swiper
          modules={[Navigation, Pagination, A11y, Autoplay]}
          navigation={false}
          loop={true}
          spaceBetween={20}
          allowTouchMove={true}
          touchStartPreventDefault={false}
          touchStartForcePreventDefault={false}
          simulateTouch={true}
          grabCursor={true}
          slidesPerGroup={3}
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            600: { slidesPerView: 3 },
            1000: { slidesPerView: 4 },
            1400: { slidesPerView: 6 },
          }}
          className="gameSwiper"
        >
          {games.map((game, index) => (
            <SwiperSlide key={index} className={styles.slideCard}>
              <div className={styles.cardHeader}>
                <span className={styles.date}>
                  {game.date.split(' ').slice(0, 2).join(' ')}
                  <span className={styles.gameTime}> {game.date.split(' ')[2]}</span>
                </span>
                <span className={styles.leagueInfo}>
                  <span className={styles.tourInfo}>{game.tour}</span>
                  <span className={styles.leagueName}>{game.league.split(' ').slice(0, 2).join(' ')}</span>
                  <span className={styles.leagueGender}>{game.league.split(' ').pop()}</span>
                  <Image className={styles.bg_img}
                    src="/img/slider_item_icon.svg"
                    width={89}
                    height={98}
                    alt="icon"
                  />
                </span>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.team}>
                  <Image
                    src={game.team1.logo}
                    alt={game.team1.name}
                    width={32}
                    height={32}
                  />
                  <span className={styles.teamName}>{game.team1.name}</span>
                </div>
                <div className={styles.team}>
                  <Image
                    src={game.team2.logo}
                    alt={game.team2.name}
                    width={32}
                    height={32}
                  />
                  <span className={styles.teamName}>{game.team2.name}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className={`${styles.buttonContainer} container`}>
          <button className={styles.calendarButton}>
            <Image
              src="/img/calendar.svg"
              alt="Calendar"
              width={16}
              height={16}
            />
            <span>CALENDAR</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameSlider;
