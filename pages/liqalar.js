"use client";

import React, { useMemo, useState, useEffect, useRef } from "react";
import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "../styles/Ligalar.module.css";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, A11y, Autoplay } from "swiper/modules";
import Image from "next/image";

// ❗ Swiper css-ləri import edilməyibsə, mütləq əlavə et:
// import "swiper/css";
// import "swiper/css/pagination";

const clubCards = [
  { name: "Azərrail", logo: "/img/moik_logo.png" },
  { name: "Murov Az Terminal", logo: "/img/mevza_logo.png" },
  { name: "DH Volley", logo: "/img/avf_logo.png" },
  { name: "Gəncə", logo: "/img/sponsor_logo.png" },
  { name: "Abşeron", logo: "/img/avf_circle_logo.png" },
  { name: "Milli Aviasiya Akademiyası", logo: "/img/moik_logo.png" },

  { name: "Azərrail", logo: "/img/moik_logo.png" },
  { name: "Murov Az Terminal", logo: "/img/mevza_logo.png" },
  { name: "DH Volley", logo: "/img/avf_logo.png" },
  { name: "Gəncə", logo: "/img/sponsor_logo.png" },
  { name: "Abşeron", logo: "/img/avf_circle_logo.png" },
  { name: "Milli Aviasiya Akademiyası", logo: "/img/moik_logo.png" },
];

const tabs = ["Turnir cədvəli", "Nəticələr", "Növbəti oyunlar"];

const tableData = [
  {
    rank: 1,
    team: "Azərrail",
    logo: "/img/moik_logo.png",
    played: 20,
    won: 16,
    sets: "1509-1347",
    wonSets: 4,
    setRecord: "52-19",
    points: 47,
  },
  {
    rank: 2,
    team: "Murov Az Terminal",
    logo: "/img/mevza_logo.png",
    played: 19,
    won: 15,
    sets: "1537-1347",
    wonSets: 4,
    setRecord: "49-23",
    points: 43,
  },
  {
    rank: 3,
    team: "Xarı Bülbül Şuşa",
    logo: "/img/avf_logo.png",
    played: 19,
    won: 7,
    sets: "1384-1389",
    wonSets: 4,
    setRecord: "51-13",
    points: 22,
  },
  {
    rank: 4,
    team: "Neftçi",
    logo: "/img/avf_circle_logo.png",
    played: 6,
    won: 5,
    sets: "568-495",
    wonSets: 4,
    setRecord: "51-13",
    points: 16,
  },
  {
    rank: 5,
    team: "Xarı Bülbül Laçın",
    logo: "/img/sponsor_logo.png",
    played: 6,
    won: 1,
    sets: "561-347",
    wonSets: 4,
    setRecord: "51-13",
    points: 4,
  },
  {
    rank: 6,
    team: "DİN Volley",
    logo: "/img/mevza_logo.png",
    played: 6,
    won: 1,
    sets: "561-347",
    wonSets: 4,
    setRecord: "51-13",
    points: 4,
  },
];

const leagues = [
  { id: "women", name: "Yüksək Liqa - Qadınlar", active: true },
  { id: "men", name: "Yüksək Liqa - Kişilər", active: false },
  { id: "first", name: "Azərbaycan birinciliyi", active: false },
];

const seasonOptions = ["2025-2026", "2024-2025", "2023-2024"];

// ✅ Nəticələr datası (score var)
const resultsRounds = [
  {
    round: "TUR 4",
    matches: [
      {
        date: "15 NOV 2025",
        time: "16:00",
        home: { name: "Azerrail", logo: "/img/moik_logo.png" },
        away: { name: "DH Volley", logo: "/img/avf_logo.png" },
        score: "3 - 1",
      },
      {
        date: "15 NOV 2025",
        time: "16:00",
        home: { name: "Milli Aviasiya Akademiyası", logo: "/img/moik_logo.png" },
        away: { name: "Abşeron", logo: "/img/avf_circle_logo.png" },
        score: "2 - 3",
      },
      {
        date: "15 NOV 2025",
        time: "16:00",
        home: { name: "Gəncə", logo: "/img/sponsor_logo.png" },
        away: { name: "Murov Az Terminal", logo: "/img/mevza_logo.png" },
        score: "3 - 0",
      },
    ],
  },
  {
    round: "TUR 3",
    matches: [
      {
        date: "15 NOV 2025",
        time: "16:00",
        home: { name: "Abşeron", logo: "/img/avf_circle_logo.png" },
        away: { name: "Milli Aviasiya Akademiyası", logo: "/img/moik_logo.png" },
        score: "2 - 3",
      },
      {
        date: "15 NOV 2025",
        time: "16:00",
        home: { name: "DH Volley", logo: "/img/avf_logo.png" },
        away: { name: "Gəncə", logo: "/img/sponsor_logo.png" },
        score: "3 - 1",
      },
    ],
  },
];

// ✅ Növbəti oyunlar datası (score YOX)
const upcomingRounds = [
  {
    round: "TUR 5",
    matches: [
      {
        date: "22 NOV 2025",
        time: "16:00",
        home: { name: "Azərrail", logo: "/img/moik_logo.png" },
        away: { name: "Gəncə", logo: "/img/sponsor_logo.png" },
        score: " - ",
      },
      {
        date: "22 NOV 2025",
        time: "18:00",
        home: { name: "DH Volley", logo: "/img/avf_logo.png" },
        away: { name: "Abşeron", logo: "/img/avf_circle_logo.png" },
        score: " - ",
      },
    ],
  },
];

const ChevronIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.9999 7.04812L1.9749 2.81128L0.524902 4.18878L4.5499 8.42562C4.55918 8.43539 4.56858 8.4453 4.5781 8.45533C4.72249 8.60751 4.89284 8.78705 5.0597 8.92057C5.26018 9.08099 5.57322 9.27408 5.9999 9.27408C6.42659 9.27408 6.73962 9.08099 6.9401 8.92057C7.10696 8.78705 7.27732 8.6075 7.42171 8.45532C7.43123 8.44529 7.44062 8.43539 7.4499 8.42562L11.4749 4.18878L10.0249 2.81128L5.9999 7.04812Z"
      fill="#5B6D8A"
    />
  </svg>
);

// ✅ Results + Upcoming üçün eyni komponent
const MatchesView = ({ rounds, variant = "results" }) => {
  const showScore = variant === "results";

  const parseScore = (scoreStr) => {
    const m = String(scoreStr).match(/(\d+)\s*[-:]\s*(\d+)/);
    if (!m) return null;
    return { home: Number(m[1]), away: Number(m[2]) };
  };

  return (
      <div
        className={`${styles.resultsCard} ${
          variant === "upcoming" ? styles.upcomingMatches : ""
        }`}
        data-variant={variant}
      >

      {rounds.map((round) => (
        <div key={round.round} className={styles.roundBlock}>
          <div className={styles.roundTitle}>{round.round}</div>

          <div className={styles.matchList}>
            {round.matches.map((m, idx) => {
              const sc = showScore ? parseScore(m.score) : null;
              const homeWin = showScore && sc ? sc.home > sc.away : false;
              const awayWin = showScore && sc ? sc.away > sc.home : false;

              return (
                <div key={`${round.round}-${idx}`} className={styles.matchRow}>
                  <div className={styles.matchMeta}>
                    <span className={styles.metaPill}>{m.date}</span>
                    <span className={styles.metaPill}>{m.time}</span>
                  </div>

                  <div className={`${styles.matchTeams} ${!showScore ? styles.matchTeamsNoScore : ""}`}>
                    {/* HOME */}
                    <div className={`${styles.teamSide} ${homeWin ? styles.winner : ""}`}>
                      <img src={m.home.logo} alt={m.home.name} className={styles.matchLogo} />
                      <span className={styles.matchTeamName}>{m.home.name}</span>
                    </div>

                    {/* CENTER */}
                    {showScore ? (
                      <div className={styles.scoreBox}>{m.score}</div>
                    ) : (
                      <div className={`${styles.scoreBox} ${styles.scoreBoxEmpty}`}>-</div>
                    )}

                    {/* AWAY */}
                    <div className={`${styles.teamSide} ${styles.teamSideRight} ${awayWin ? styles.winner : ""}`}>
                      <span className={styles.matchTeamName}>{m.away.name}</span>
                      <img src={m.away.logo} alt={m.away.name} className={styles.matchLogo} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

const LiqalarPage = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  // dropdown values
  const [season, setSeason] = useState("2025-2026");
  const [selectedClub, setSelectedClub] = useState("all");

  // dropdown open states
  const [seasonDropdownOpen, setSeasonDropdownOpen] = useState(false);
  const [clubDropdownOpen, setClubDropdownOpen] = useState(false);

  const clubDropdownRef = useRef(null);
  const seasonDropdownRef = useRef(null);

  // uniq klub adları
  const clubOptions = useMemo(() => Array.from(new Set(clubCards.map((c) => c.name))), []);

  // click outside -> close both
  useEffect(() => {
    const onClickOutside = (e) => {
      const clubInside = clubDropdownRef.current && clubDropdownRef.current.contains(e.target);
      const seasonInside = seasonDropdownRef.current && seasonDropdownRef.current.contains(e.target);

      if (!clubInside && !seasonInside) {
        setClubDropdownOpen(false);
        setSeasonDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  // Swiper loop fix (slidesPerView=6 olan breakpoint-də şişməsin)
  const maxSlidesPerView = 6;
  const enableLoop = useMemo(() => clubCards.length > maxSlidesPerView, []);

  return (
    <>
      <Head>
        <title>Liqalar - AVF</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;700&family=Roboto:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <section className={styles.hero}>
          <div className="container">
            <h1 className={styles.heroTitle}>YÜKSƏK LİQA - QADINLAR</h1>

            <div className={`${styles.heroClubs} leagues_swiper`}>
              <Swiper
                modules={[Pagination, A11y, Autoplay]}
                className={styles.gameSwiper}
                spaceBetween={20}
                watchOverflow={true}
                loop={enableLoop}
                pagination={{ clickable: true }}
                autoplay={enableLoop ? { delay: 3000, disableOnInteraction: false } : false}
                breakpoints={{
                  0: { slidesPerView: 1, slidesPerGroup: 1 },
                  600: { slidesPerView: 3, slidesPerGroup: 1 },
                  1000: { slidesPerView: 4, slidesPerGroup: 1 },
                  1400: { slidesPerView: Math.min(6, clubCards.length), slidesPerGroup: 1 },
                }}
              >
                {clubCards.map((club, index) => (
                  <SwiperSlide key={`${club.name}-${index}`} className={styles.slideCard}>
                    <Image className={styles.bg_img} src="/img/slider_item_icon.svg" width={89} height={98} alt="icon" />
                    <div className={styles.cardBody}>
                      <div className={styles.team}>
                        <Image src={club.logo} alt={club.name} width={64} height={64} />
                        <span className={styles.sliderTeamName}>{club.name}</span>
                      </div>

                      <Link href="#" className={styles.clubButton}>
                        KLUB HAQQINDA
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M7.43938 5.64645L3.14648 1.35356L3.85359 0.646454L8.14648 4.93935C8.1529 4.94577 8.15931 4.95218 8.16572 4.95858C8.31568 5.10848 8.46142 5.25416 8.56544 5.3905C8.68271 5.5442 8.79293 5.74318 8.79293 6.00001C8.79293 6.25684 8.68271 6.45582 8.56544 6.60952C8.46142 6.74585 8.31569 6.89152 8.16574 7.04142C8.15933 7.04783 8.15291 7.05424 8.14648 7.06067L3.85359 11.3536L3.14648 10.6465L7.43938 6.35356C7.61604 6.1769 7.71222 6.07922 7.77042 6.00294C7.77118 6.00194 7.77192 6.00097 7.77264 6.00001C7.77192 5.99905 7.77118 5.99807 7.77042 5.99708C7.71222 5.9208 7.61604 5.82312 7.43938 5.64645Z"
                            fill="#2E3C52"
                          />
                        </svg>
                      </Link>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </section>

        <section className={styles.tableSection}>
          <div className="container">
            <div className={styles.tabBar}>
              <div className={styles.tabButtons}>
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={`${styles.tabButton} ${activeTab === tab ? styles.tabButtonActive : ""}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className={styles.selectorRow}>
                {/* CLUB DROPDOWN */}
                <div className={styles.selectorGroup} ref={clubDropdownRef}>
                  <button
                    type="button"
                    className={styles.dropdownTrigger}
                    onClick={() => {
                      setClubDropdownOpen((v) => !v);
                      setSeasonDropdownOpen(false);
                    }}
                  >
                    <span>{selectedClub === "all" ? "Klub seç" : selectedClub}</span>
                    <span className={styles.dropdownChevron}>
                      <ChevronIcon />
                    </span>
                  </button>

                  {clubDropdownOpen && (
                    <div className={styles.dropdownMenu} role="listbox">
                      <button
                        type="button"
                        className={`${styles.dropdownItem} ${selectedClub === "all" ? styles.dropdownItemActive : ""}`}
                        onClick={() => {
                          setSelectedClub("all");
                          setClubDropdownOpen(false);
                        }}
                      >
                        Klub seç
                      </button>

                      {clubOptions.map((name, idx) => (
                        <button
                          key={`${name}-${idx}`}
                          type="button"
                          className={`${styles.dropdownItem} ${selectedClub === name ? styles.dropdownItemActive : ""}`}
                          onClick={() => {
                            setSelectedClub(name);
                            setClubDropdownOpen(false);
                          }}
                        >
                          {name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* SEASON DROPDOWN */}
                <div className={styles.selectorGroup} ref={seasonDropdownRef}>
                  <button
                    type="button"
                    className={styles.dropdownTrigger}
                    onClick={() => {
                      setSeasonDropdownOpen((v) => !v);
                      setClubDropdownOpen(false);
                    }}
                  >
                    <span>{season}</span>
                    <span className={styles.dropdownChevron}>
                      <ChevronIcon />
                    </span>
                  </button>

                  {seasonDropdownOpen && (
                    <div className={styles.dropdownMenu} role="listbox">
                      {seasonOptions.map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={`${styles.dropdownItem} ${season === s ? styles.dropdownItemActive : ""}`}
                          onClick={() => {
                            setSeason(s);
                            setSeasonDropdownOpen(false);
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className={styles.contentGrid}>
              <div>
                {activeTab === "Turnir cədvəli" && (
                  <div className={styles.tableContainer}>
                    <div className={styles.tableHeader}>
                      <div className={styles.headerCell}>№</div>
                      <div className={`${styles.headerCell} ${styles.teamHeaderCell}`}>KLUBLAR</div>
                      <div className={styles.headerCell}>O</div>
                      <div className={styles.headerCell}>Q</div>
                      <div className={styles.headerCell}>H</div>
                      <div className={styles.headerCell}>M</div>
                      <div className={styles.headerCell}>T-F</div>
                      <div className={styles.headerCell}>X</div>
                    </div>

                    <div className={styles.tableBody}>
                      {tableData.map((team) => (
                        <div key={team.rank} className={styles.tableRow}>
                          <div className={styles.rankCell}>{team.rank}</div>
                          <div className={styles.teamCell}>
                            <img src={team.logo} alt={team.team} className={styles.teamLogo} />
                            <span className={styles.teamName}>{team.team}</span>
                          </div>
                          <div className={styles.dataCell}>{team.played}</div>
                          <div className={styles.dataCell}>{team.won}</div>
                          <div className={styles.dataCell}>{team.sets}</div>
                          <div className={styles.dataCell}>{team.wonSets}</div>
                          <div className={styles.dataCell}>{team.setRecord}</div>
                          <div className={`${styles.dataCell} ${styles.pointsCell}`}>{team.points}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "Nəticələr" && <MatchesView rounds={resultsRounds} variant="results" />}

                {activeTab === "Növbəti oyunlar" && <MatchesView rounds={upcomingRounds} variant="upcoming" />}
              </div>

              <aside className={styles.leagueCard}>
                <h3 className={styles.leagueTitle}>Liqalar</h3>
                <div className={styles.leagueList}>
                  {leagues.map((league) => (
                    <button
                      key={league.id}
                      type="button"
                      className={`${styles.leagueItem} ${league.active ? styles.leagueItemActive : ""}`}
                    >
                      {league.name}
                    </button>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

    </>
  );
};

export default LiqalarPage;
