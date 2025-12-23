import React, { useState, useEffect } from "react";
import Head from "next/head";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import Link from "next/link";
import styles from "../styles/Team.module.css";
import gameSliderStyles from "../components/GameSlider.module.css";

const about = {
  name: "Murov Az Terminal",
  logo: "/img/moik_logo.png",
  description:
    "Murov Az Terminal peşəkar voleybol klubu olaraq illərdir Azərbaycan çempionatında mübarizə aparır. Komandada yerli və legioner oyunçular çıxış edir, klub idarəsi isə inkişafa yönəlik infrastruktur və akademiya layihələri üzərində çalışır.",
  gallery: "/img/manshet.png",
};

const summaryStats = [
  { label: "TURNİR", value: "Yüksək Liqa" },
  { label: "DƏSTƏKLƏYİCİ", value: "Azərterminal" },
  { label: "2024/25", value: "3-cü yer" },
  { label: "SON OYUN", value: "3:2 Qələbə" },
  { label: "NÖVBƏTİ OYUN", value: "VS Neftçi" },
  { label: "STADION", value: "Bakı İdman Sarayı" },
];

const coachingStaff = [
  { name: "Emin Əliyev", role: "Baş məşqçi", photo: "/img/manshet.png" },
  {
    name: "Yami Jordanella",
    role: "Köməkçi məşqçi",
    photo: "/img/manshet.png",
  },
  { name: "Şahin Məmmədov", role: "Analitik",photo: "/img/person_defoult.png" },
  
];

const players = [
  { name: "Gerasikina Olga", role: "Smal oyunçu", photo: "/img/manshet.png", aboutAge: "Yaş: 18",aboutHeight: "Boy: 180 sm", aboutWeight: "Çəki: 67 kq",Number: "8"  },
  { name: "Nika Lipečuk", role: "Smal oyunçu", photo: "/img/manshet.png", aboutAge: "Yaş: 18",aboutHeight: "Boy: 180 sm", aboutWeight: "Çəki: 67 kq",Number: "8"  },
  { name: "Karina Zelenaya", role: "Müdafiəçi", photo: "/img/manshet.png", aboutAge: "Yaş: 18",aboutHeight: "Boy: 180 sm", aboutWeight: "Çəki: 67 kq" ,Number: "8" },
  { name: "Ksenija Zveka", role: "Kənar hücumçu", photo: "/img/manshet.png", aboutAge: "Yaş: 18",aboutHeight: "Boy: 180 sm", aboutWeight: "Çəki: 67 kq" ,Number: "8" },
  { name: "Jelena Buzanda", role: "Smal oyunçu", photo: "/img/manshet.png" , aboutAge: "Yaş: 18",aboutHeight: "Boy: 180 sm", aboutWeight: "Çəki: 67 kq" ,Number: "8"},
  { name: "Fədaiyə Tagiyeva", role: "Pasör", photo: "/img/manshet.png", aboutAge: "Yaş: 18",aboutHeight: "Boy: 180 sm", aboutWeight: "Çəki: 67 kq"  ,Number: "8"},
  { name: "Merve Peynirci", role: "Libero", photo: "/img/manshet.png" , aboutAge: "Yaş: 18",aboutHeight: "Boy: 180 sm", aboutWeight: "Çəki: 67 kq" ,Number: "8"},
  { name: "Aygün Bayramova", role: "Mərkəz bloker", photo: "/img/person_defoult.png" , aboutAge: "Yaş: 18",aboutHeight: "Boy: 180 sm", aboutWeight: "Çəki: 67 kq" ,Number: "8"},
];

const techStaff = [
  { name: "Kamran Quliyev", role: "Menecer", photo: "/img/manshet.png" },
  { name: "Rovşən Hüseynov", role: "Həkim", photo: "/img/manshet.png" },
  { name: "Sənan Abdullayev", role: "Fizioterapevt" },
];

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

const TeamGameSlider = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <div className={`${styles.teamGameSlider} teamGameSlider`}>
      <div className={`${styles.sliderWrapper} container`}>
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
            delay: 4000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            600: { slidesPerView: 2 },
            1000: { slidesPerView: 3 },
            1400: { slidesPerView: 4 },
          }}
          className={`${gameSliderStyles.gameSwiper} ${styles.teamSwiper}`}
        >
          {games.map((game, index) => (
            <SwiperSlide key={index} className={`${gameSliderStyles.slideCard} ${styles.teamSlideCard}`}>
              <div className={`${gameSliderStyles.cardHeader} ${styles.teamCardHeader}`}>
                <span className={`${gameSliderStyles.date} ${styles.teamDate}`}>
                  {game.date.split(' ').slice(0, 2).join(' ')}
                  <span className={`${gameSliderStyles.gameTime} ${styles.teamGameTime}`}> {game.date.split(' ')[2]}</span>
                </span>
                <span className={`${gameSliderStyles.leagueInfo} ${styles.teamLeagueInfo}`}>
                  <span className={`${gameSliderStyles.tourInfo} ${styles.teamTourInfo}`}>{game.tour}</span>
                  <span className={`${gameSliderStyles.leagueName} ${styles.teamLeagueName}`}>{game.league.split(' ').slice(0, 2).join(' ')}</span>
                  <span className={`${gameSliderStyles.leagueGender} ${styles.teamLeagueGender}`}>{game.league.split(' ').pop()}</span>
                  <Image 
                    className={`${gameSliderStyles.bg_img} ${styles.teamBgImg}`}
                    src="/img/slider_item_icon.svg"
                    width={89}
                    height={98}
                    alt="icon"
                  />
                </span>
              </div>
              <div className={`${gameSliderStyles.cardBody} ${styles.teamCardBody}`}>
                <div className={`${gameSliderStyles.team} ${styles.teamItem}`}>
                  <Image
                    src={game.team1.logo}
                    alt={game.team1.name}
                    width={32}
                    height={32}
                  />
                  <span className={`${gameSliderStyles.teamName} ${styles.teamName1}`}>{game.team1.name}</span>
                </div>
                <div className={`${gameSliderStyles.team} ${styles.teamItem}`}>
                  <Image
                    src={game.team2.logo}
                    alt={game.team2.name}
                    width={32}
                    height={32}
                  />
                  <span className={`${gameSliderStyles.teamName} ${styles.teamName2}`}>{game.team2.name}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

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
      {person.aboutAge && <div className={styles.personAboutContainer}>
        {person.aboutAge && <div className={styles.personAbout}>{person.aboutAge}</div>}
        {person.aboutHeight && <div className={styles.personAbout}>{person.aboutHeight}</div>}
        {person.aboutWeight && <div className={styles.personAbout}>{person.aboutWeight}</div>}
      </div>
      }
      {person.Number && <div className={styles.personNumber}>{person.Number}</div>}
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
            <div className={styles.heroTop}>
              <Link href="/" className={styles.backLink}>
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
                    d="M4.56062 6.35355L8.85352 10.6464L8.14641 11.3535L3.85352 7.06065C3.8471 7.05423 3.84069 7.04783 3.83428 7.04142C3.68432 6.89152 3.53858 6.74584 3.43456 6.6095C3.31729 6.4558 3.20707 6.25682 3.20707 5.99999C3.20707 5.74316 3.31729 5.54418 3.43456 5.39048C3.53858 5.25415 3.68431 5.10848 3.83426 4.95858C3.84067 4.95217 3.84709 4.94576 3.85352 4.93933L8.14641 0.646439L8.85352 1.35355L4.56062 5.64644C4.38396 5.8231 4.28778 5.92078 4.22958 5.99706C4.22882 5.99806 4.22808 5.99904 4.22736 5.99999C4.22808 6.00095 4.22882 6.00193 4.22958 6.00292C4.28778 6.0792 4.38396 6.17688 4.56062 6.35355Z"
                    fill="white"
                  />
                </svg>{" "}
                Geri qayıt
              </Link>
            </div>
            <div className={styles.heroContent}>
              <div className={styles.heroLogoWrap}>
                <img src={about.logo} alt={about.name} />
              </div>
              <h1 className={styles.heroTitle}>{about.name}</h1>
            </div>
          </div>
        </header>
        <div className={`${styles.aboutCard}`}>
          <div className={`container ${styles.aboutCardContent}`}>
            <div className={styles.aboutText}>
              <h3>Klub haqqında</h3>
              <p>{about.description}</p>
            </div>
            <div className={styles.aboutImage}>
              <img src={about.gallery} alt="Komanda" />
            </div>
          </div>
        </div>

        <TeamGameSlider />

        <Section title="Məşqçi heyəti" people={coachingStaff} />
        <Section title="Oyunçular" people={players} />
        <Section title="Texniki heyəti" people={techStaff} />
      </main>

    </>
  );
};

export default TeamPage;
