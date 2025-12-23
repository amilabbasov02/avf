import React, { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./Footer.module.css";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";

const games = [
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/fivb_logo.png" },
    link: "#",
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/mevza_logo.png" },
    link: "#",
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/fivb_logo.png" },
    link: "#",
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/mevza_logo.png" },
    link: "#",
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/mevza_logo.png" },
    link: "#",
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/fivb_logo.png" },
    link: "#",
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/mevza_logo.png" },
    link: "#",
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/fivb_logo.png" },
    link: "#",
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/fivb_logo.png" },
    link: "#",
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/fivb_logo.png" },
    link: "#",
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/fivb_logo.png" },
    link: "#",
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/fivb_logo.png" },
    link: "#",
  },
  {
    date: "17 NOV 16:00",
    tour: "TUR 2",
    league: "YÜKSƏK LİQA QADINLAR",
    team: { name: "OIK", logo: "/img/fivb_logo.png" },
    link: "#",
  },
];

const navColumns = [
  {
    title: "AVF",
    links: ["Haqqımızda", "Rəhbərlik", "İdarə heyəti", "Tarix", "Bizə qoşul"],
  },
  {
    title: "Milli komandalar",
    links: [
      "Kişilər",
      "Qadınlar",
      "Aşağı yaş qrupları - Qızlar",
      "Aşağı yaş qrupları - Oğlanlar",
    ],
  },
  {
    title: "Liqalar",
    links: [
      "Yüksək Liqa - Qadınlar",
      "Yüksək Liqa - Kişilər",
      "Azərbaycan birinciliyi",
    ],
  },
  {
    title: "Xəbərlər",
    links: ["Yerli xəbərlər", "Beynəlxalq xəbərlər", "Tədbirlər"],
  },
  {
    title: "Digər",
    links: [
      "Çimərlik voleybolu",
      "Qalereya",
      "Seminarlar",
      "Canlı yayın",
      "Bilet satışı",
      "Əlaqə",
    ],
  },
];

const socialLinks = [
  { label: "AVF LIVE", short: "YT" },
  { label: "AVF", short: "yt" },
  { label: "instagram", short: "IG" },
  { label: "Facebook", short: "FB" },
  { label: "Telegram", short: "TG" },
  { label: "WhatsApp", short: "wp" },
];

const partners = [
  { name: "CEV", logo: "/img/sponsor_logo.png" },
  { name: "MEVZA", logo: "/img/xaribulbul_logo.png" },
  { name: "FIVB", logo: "/img/ball.svg" },
  { name: "Milli Olimpiya Komitəsi", logo: "/img/moik_logo.png" },
  { name: "AZE", logo: "/img/avf_logo.png" },
];

const Footer = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [partnersSwiper, setPartnersSwiper] = useState(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={styles.topRow}>
        <div className={styles.brandBlock}>
          <Link href="/">
            <Image
              src="/img/avf_circle_logo.png"
              alt="AVF loqo"
              width={140}
              height={140}
            />
          </Link>
        </div>
        <div className={styles.navColumns}>
          {navColumns.map((column) => (
            <div key={column.title} className={styles.column}>
              <h4 className={styles.columnTitle}>{column.title}</h4>
              <ul className={styles.linkList}>
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className={styles.linkItem}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.middleRow}>
        <span className={styles.copy}>© 2025 AVF. Bütün hüquqlar qorunur.</span>
        <div className={styles.socialGrid}>
          {socialLinks.map((item) => (
            <a key={item.label} href="#" className={styles.socialButton}>
              <Image
                src={`/img/${item.short.toLowerCase()}_icon.svg`}
                alt={item.label}
                width={24}
                height={24}
              />
              <span className={styles.socialLabel}>{item.label}</span>
            </a>
          ))}
        </div>
        <div className={styles.legalLinks}>
          <a href="#" className={styles.legalLink}>
            Məxfilik siyasəti
          </a>
          <a href="#" className={styles.legalLink}>
            Şərtlər və qaydalar
          </a>
        </div>
      </div>

      <div className={`${styles.partnersSlider} footer_partners_slider`}>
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
              slidesPerGroup={2}
              pagination={{
                clickable: true,
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                0: { slidesPerView: 1 },
                600: { slidesPerView: 2 },
                1000: { slidesPerView: 3 },
                1400: { slidesPerView: 5 },
              }}
              className="gameSwiper"
            >
              {games.map((game, index) => (
                <SwiperSlide key={index} className={styles.slideCard}>
                  <div className={styles.cardBody}>
                    <div className={styles.team}>
                      <Image
                        src={game.team.logo}
                        alt={game.team.name}
                        width={220}
                        height={64}
                      />
                    </div>
                    <Link href={game.link}>
                      {" "}
                      Keçid et{" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M7.43932 5.64649L3.14642 1.35359L3.85353 0.646484L8.14642 4.93938C8.15284 4.9458 8.15925 4.95221 8.16566 4.95861C8.31562 5.10851 8.46136 5.25419 8.56538 5.39053C8.68265 5.54423 8.79287 5.74321 8.79287 6.00004C8.79287 6.25687 8.68265 6.45585 8.56538 6.60955C8.46136 6.74588 8.31563 6.89155 8.16568 7.04145C8.15927 7.04786 8.15285 7.05427 8.14642 7.0607L3.85353 11.3536L3.14642 10.6465L7.43932 6.35359C7.61598 6.17693 7.71216 6.07925 7.77036 6.00297C7.77112 6.00197 7.77186 6.001 7.77258 6.00004C7.77186 5.99908 7.77112 5.9981 7.77036 5.99711C7.71216 5.92083 7.61598 5.82315 7.43932 5.64649Z"
                          fill="#15191F"
                        />
                      </svg>
                    </Link>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.footer_bottom_bar}>
          <span className={styles.siteByLabel}>Site by:</span>
          <div className={styles.siteByBadge}>
            <Image
              src="/img/sm_logo.svg"
              alt="SmartBee loqo"
              width={126}
              height={24}
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
