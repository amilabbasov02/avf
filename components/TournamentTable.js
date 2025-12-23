"use client";
import React, { useState } from "react";
import styles from "./TournamentTable.module.css";

const tournamentData = {
  "yuksek-liqa": {
    men: [
      {
        rank: 1,
        team: "Azərrail",
        logo: "/img/azerrail_logo.png",
        played: 20,
        won: 16,
        sets: "1509-1347",
        wonSets: 4,
        lostSets: "52-19",
        points: 47,
      },
      {
        rank: 2,
        team: "Murov Az Terminal",
        logo: "/img/murov_logo.png",
        played: 19,
        won: 15,
        sets: "1537-1347",
        wonSets: 3,
        lostSets: "49-23",
        points: 43,
      },
      {
        rank: 3,
        team: "Xarı Bülbül Şuşa",
        logo: "/img/xaribulbul_logo.png",
        played: 19,
        won: 7,
        sets: "1384-1389",
        wonSets: 3,
        lostSets: "51-13",
        points: 22,
      },
      {
        rank: 4,
        team: "Neftçi",
        logo: "/img/neftci_logo.png",
        played: 6,
        won: 5,
        sets: "568-495",
        wonSets: 3,
        lostSets: "51-13",
        points: 16,
      },
      {
        rank: 5,
        team: "Xarı Bülbül Laçın",
        logo: "/img/xaribulbullacin_logo.png",
        played: 6,
        won: 1,
        sets: "561-347",
        wonSets: 3,
        lostSets: "51-13",
        points: 4,
      },
    ],
    women: [
      {
        rank: 1,
        team: "DİN Volley",
        logo: "/img/din_logo.png",
        played: 5,
        won: 1,
        sets: "561-347",
        wonSets: 3,
        lostSets: "51-13",
        points: 4,
      },
      {
        rank: 2,
        team: "Azərrail",
        logo: "/img/azerrail_logo.png",
        played: 20,
        won: 16,
        sets: "1509-1347",
        wonSets: 4,
        lostSets: "52-19",
        points: 47,
      },
      {
        rank: 3,
        team: "Abşeron",
        logo: "/img/abseron_logo.png",
        played: 19,
        won: 7,
        sets: "1384-1389",
        wonSets: 3,
        lostSets: "51-13",
        points: 22,
      },
      {
        rank: 4,
        team: "Murov Az Terminal",
        logo: "/img/murov_logo.png",
        played: 19,
        won: 15,
        sets: "1537-1347",
        wonSets: 3,
        lostSets: "49-23",
        points: 43,
      },
      {
        rank: 5,
        team: "Milli Aviasiya Akademiyası",
        logo: "/img/maa_logo.png",
        played: 6,
        won: 5,
        sets: "568-495",
        wonSets: 3,
        lostSets: "51-13",
        points: 16,
      },
    ],
  },
};

const TournamentTable = () => {
  const [selectedCategory] = useState("yuksek-liqa");

  const categories = [{ id: "yuksek-liqa", name: "YÜKSƏK LİQA" }];

  const currentData = tournamentData[selectedCategory];

  const renderTable = (data, title, gender) => (
    <div className={styles.tableContainer}>
      <h3 className={styles.tableTitle}>
        {title} <span>{gender}</span>
      </h3>

      {/* Table Header */}
      <div className={styles.tableHeader}>
        <div className={styles.headerCell}>№</div>
        <div className={`${styles.headerCell} ${styles.teamHeaderCell}`}>
          KLUBLAR
        </div>
        <div className={styles.headerCell}>O</div>
        <div className={styles.headerCell}>Q</div>
        <div className={styles.headerCell}>H</div>
        <div className={styles.headerCell}>M</div>
        <div className={styles.headerCell}>T-F</div>
        <div className={styles.headerCell}>X</div>
      </div>

      {/* Table Body */}
      <div className={styles.tableBody}>
        {data.map((team) => (
          <div key={team.rank} className={styles.tableRow}>
            <div className={styles.rankCell}>{team.rank}</div>
            <div className={styles.teamCell}>
              <img
                src={team.logo}
                alt={team.team}
                className={styles.teamLogo}
              />
              <span className={styles.teamName}>{team.team}</span>
            </div>
            <div className={styles.dataCell}>{team.played}</div>
            <div className={styles.dataCell}>{team.won}</div>
            <div className={styles.dataCell}>{team.sets}</div>
            <div className={styles.dataCell}>{team.wonSets}</div>
            <div className={styles.dataCell}>{team.lostSets}</div>
            <div className={`${styles.dataCell} ${styles.pointsCell}`}>
              {team.points}
            </div>
          </div>
        ))}
      </div>

      <button className={styles.moreButton}>
        TURNİR CƏDVƏLİNƏ ƏTRAFLI BAX{" "}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="6"
          height="11"
          viewBox="0 0 6 11"
          fill="none"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M4.29289 5L0 0.707107L0.707107 0L5 4.29289C5.00642 4.29931 5.01283 4.30572 5.01924 4.31212C5.1692 4.46203 5.31494 4.60771 5.41896 4.74404C5.53622 4.89774 5.64645 5.09672 5.64645 5.35355C5.64645 5.61039 5.53622 5.80936 5.41896 5.96306C5.31494 6.09939 5.16921 6.24507 5.01925 6.39497C5.01284 6.40137 5.00642 6.40779 5 6.41421L0.707107 10.7071L0 10L4.29289 5.70711C4.46956 5.53045 4.56573 5.43277 4.62394 5.35648C4.62469 5.35549 4.62543 5.35451 4.62616 5.35355C4.62543 5.3526 4.62469 5.35162 4.62394 5.35063C4.56573 5.27434 4.46956 5.17666 4.29289 5Z"
            fill="#15191F"
          />
        </svg>
      </button>
    </div>
  );

  return (
    <div className={styles.tournamentSection}>
      <div className="container">
        <h2 className={styles.sectionTitle}>TURNİR CƏDVƏLİ</h2>

        <div className={styles.tablesWrapper}>
          {renderTable(
            currentData.men,
            categories.find((c) => c.id === selectedCategory).name,
            "KİŞİLƏR"
          )}
          {renderTable(
            currentData.women,
            categories.find((c) => c.id === selectedCategory).name,
            "QADINLAR"
          )}
        </div>
      </div>
    </div>
  );
};

export default TournamentTable;
