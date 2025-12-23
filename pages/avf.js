import React, { useState, useEffect } from "react";
import Head from "next/head";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import Link from "next/link";
import styles from "../styles/Team.module.css";
import gameSliderStyles from "../components/GameSlider.module.css";

const about = {
  name: "Azərbaycan Voleybol Federasiyası",
  logo: "/img/moik_logo.png",
  description:
    "Dəmiryolçular klubunda, sonra isə Neftçi cəmiyyətində ilk voleybol məşqləri keçirilib. Xüsusilə qadın voleybolçular SSRİ yığmasına seçilərək dünya və Avropa çempionatlarında ölkəni təmsil ediblər. Bakı klubları SSRİ çempionatlarında yüksək yerlər tutmuş, gənc idmançılar üçün əsas təcrübə meydanı olub. Azərbaycan Voleybol Federasiyası 1992-ci ildən Beynəlxalq Voleybol Federasiyasının (FIVB) və Avropa Voleybol Konfederasiyasının (CEV) tam hüquqlu həqiqi üzvü olub. 2005-ci ildə isə Şərqi Avropa Voleybol Zonal Assosiasiyasına (EEVZA) daxil olub. 2023-cü il aprelin 11-də Azərbaycan Voleybol Federasiyasının hesabat-seçki konfransı keçirilib. Şahin Bağırov yekdilliklə federasiyanın prezidenti seçilib.",
  gallery: "/img/avf_page_img.png",
};

const coachingStaff = [
  {
    name: "Şahin Bağırov ",
    role: "Federasiya prezidenti",
    photo: "/img/avf_person.png",
  },
  {
    name: "Şahin Bağırov ",
    role: "Federasiya prezidenti",
    photo: "/img/avf_person.png",
  },
  {
    name: "Şahin Bağırov ",
    role: "Federasiya prezidenti",
    photo: "/img/avf_person.png",
  },
  {
    name: "Şahin Bağırov ",
    role: "Federasiya prezidenti",
    photo: "/img/avf_person.png",
  },
  {
    name: "Şahin Bağırov ",
    role: "Federasiya prezidenti",
    photo: "/img/avf_person.png",
  },
];

const players = [
  { name: "Zaur Axundov", role: "Üzv", photo: "/img/person_defoult.png" },
  { name: "Zaur Axundov", role: "Üzv", photo: "/img/person_defoult.png" },
  { name: "Zaur Axundov", role: "Üzv", photo: "/img/person_defoult.png" },
  { name: "Zaur Axundov", role: "Üzv", photo: "/img/person_defoult.png" },
  { name: "Zaur Axundov", role: "Üzv", photo: "/img/person_defoult.png" },
];

const PersonCard = ({ person }) => (
  <div className={styles.personCard}>
    <div className={styles.personPhoto}>
      {person.photo ? (
        <img src={person.photo} alt={person.name} />
      ) : (
        <div className={styles.photoPlaceholder}>{person.name.charAt(0)}</div>
      )}
    </div>
    <div className={styles.personMeta}>
      <div className={styles.personName}>{person.name}</div>
      {person.aboutAge && (
        <div className={styles.personAboutContainer}>
          {person.aboutAge && (
            <div className={styles.personAbout}>{person.aboutAge}</div>
          )}
          {person.aboutHeight && (
            <div className={styles.personAbout}>{person.aboutHeight}</div>
          )}
          {person.aboutWeight && (
            <div className={styles.personAbout}>{person.aboutWeight}</div>
          )}
        </div>
      )}
      {person.Number && (
        <div className={styles.personNumber}>{person.Number}</div>
      )}
      <div className={styles.personRole}>{person.role}</div>
    </div>
  </div>
);

const Section = ({ title, people }) => (
  <section className={styles.section}>
    <div className="container">
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.cardGrid}>
        {people.map((p) => (
          <PersonCard key={p.name} person={p} />
        ))}
      </div>
    </div>
  </section>
);

const TeamPage = () => {
  return (
    <>
      <Head>
        <title>{about.name} - AVF</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;700&family=Roboto:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.main}>
        <header className={styles.hero}>
          <div className="container">
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>{about.name}</h1>
            </div>
          </div>
        </header>
        <div className={`${styles.aboutCard}`}>
          <div className={`container ${styles.aboutCardContent}`}>
            <div className={styles.aboutImage}>
              <img src={about.gallery} alt="Komanda" />
            </div>
            <div className={styles.aboutText}>
              <h3>AVF Haqqında</h3>
              <p>{about.description}</p>
            </div>
          </div>
        </div>

        <Section title="Rəhbərlik" people={coachingStaff} />
        <Section title="Idarə heyəti" people={players} />
      </main>
    </>
  );
};

export default TeamPage;
