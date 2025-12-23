import React from "react";
import styles from "./InternationalNewsSection.module.css";
import Image from "next/image";

const newsData = [
  {
    id: 1,
    image:
      "https://loremflickr.com/301/181/volleyball,player,female,spike?random=1",
    dateFirst: "15 NOV",
    dateLast:"16:00",
    title:
      "ABŞ-lı Donlin və Denəburq Adelaide ön alnıyor finalda Anouk və Zoeni geridə qoydular",
    tags: ["MƏTN"],
  },
  {
    id: 2,
    image:
      "https://loremflickr.com/301/181/volleyball,player,male,team?random=2",
    dateFirst: "15 NOV",
    dateLast:"16:00",
    title:
      "Praia SESI ilə beş setlik döyüşdən sonra məğlubiyyətsiz davam edir, lakin ikinci yerə...",
    tags: ["MƏTN"],
  },
  {
    id: 3,
    image:
      "https://loremflickr.com/301/181/volleyball,player,male,spike?random=3",
    dateFirst: "15 NOV",
    dateLast:"16:00",
    title: "Mol və Sørum Avstraliyada ilk hovuz qaliblərdir",
    tags: ["MƏTN", "VİDEO", "FOTO"],
  },
  {
    id: 4,
    image:
      "https://loremflickr.com/301/181/volleyball,player,female,celebrating?random=4",
    dateFirst: "15 NOV",
    dateLast:"16:00",
    title:
      "Yaponiyada bu həftə sonu yüksək səviyyəli qadın toqquşmaları baş verəcək",
    tags: ["MƏTN"],
  },
];

const InternationalNewsSection = () => {
  return (
    <div className={styles.newsSection}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>
            BEYNƏLXALQ <span>XƏBƏRLƏR</span>
          </h2>
          <button className={styles.viewMoreButton}>DAHA ÇOX &gt;</button>
        </div>
        <div className={styles.newsGrid}>
          {newsData.map((news) => (
            <div key={news.id} className={styles.newsCard}>
              <div
                className="image"
                style={{
                  width: "100%",
                  height: "100%",
                  background: `linear-gradient(180deg, rgba(10, 30, 61, 0.00) 50%, #0A1E3D 100%), url(${news.image}) lightgray 50% / cover no-repeat`,
                }}
              ></div>
              <div className={styles.tagsContainer}>
                {news.tags &&
                  news.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag === "MƏTN" && (
                        <span className={styles.iconWrapper}>
                          <Image
                            src="/img/text_icon.svg"
                            alt="Text"
                            width={14}
                            height={14}
                          />
                          {tag}
                        </span>
                      )}
                      {tag === "VİDEO" && (
                        <span className={styles.iconWrapper}>
                          <Image
                            src="/img/video_icon.svg"
                            alt="Video"
                            width={14}
                            height={14}
                          />
                          {tag}
                        </span>
                      )}
                      {tag === "FOTO" && (
                        <span className={styles.iconWrapper}>
                          <Image
                            src="/img/foto_icon.svg"
                            alt="Foto"
                            width={14}
                            height={14}
                          />
                          {tag}
                        </span>
                      )}
                    </span>
                  ))}
              </div>

              <div className={styles.date}>
                <span className={styles.datefirst}>{news.dateFirst}</span>
                <span className={styles.datelast}>{news.dateLast}</span>
              </div>

              <div className={styles.contentContainer}>
                <h3 className={styles.title}>{news.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InternationalNewsSection;
