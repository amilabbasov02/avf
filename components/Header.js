import React from 'react';
import Image from 'next/image';
import styles from './Header.module.css';

const socialLinks = [
  { label: "calendar", short: "calendar" },
  { label: "AVF LIVE", short: "YT" },
  { label: "AVF", short: "yt" },
  { label: "", short: "IG" },
  { label: "", short: "FB" },
  { label: "", short: "TG" },
  { label: "", short: "wp" },
];

const Header = () => {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.logoContainer}>
            <Image src="/img/avf_logo.png" alt="AVF Logo" width={150} height={50} />
          </div>
          <nav className={styles.nav}>
            <ul>
              <li><a href="#">AVF</a></li>
              <li><a href="#">MİLLİ KOMANDA</a></li>
              <li><a href="#">LİQALAR</a></li>
              <li><a href="#">ÇİMƏRLİK VOLEYBOLU</a></li>
              <li><a href="#">XƏBƏRLƏR</a></li>
              <li><a href="#">GALEREYA</a></li>
              <li><a href="#">SEMİNARLAR</a></li>
              <li><a href="#">BİLET SATIŞI</a></li>
              <li><a href="#">ƏLAQƏ</a></li>
            </ul>
          </nav>
          <div className={styles.actions}>
            <div className={styles.langSelector}>
              <span>AZE</span>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L5 5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className={styles.searchIcon}>
              <Image src="/img/search_icon.svg" alt="Search Icon" width={20} height={20} />
            </div>
            <button className={styles.liveButton}>CANLI YAYIN</button>
          </div>
        </div>
      </header>

      <div className={styles.socialDock}>
        {socialLinks.map((item) => (
          <a key={item.label} href="#" className={styles.dockButton} aria-label={item.label}>
            <Image
              src={`/img/${item.short.toLowerCase()}_icon.svg`}
              alt={item.label}
              width={24}
              height={24}
            />
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </>
  );
};

export default Header;
