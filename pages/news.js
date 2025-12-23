import React from "react";
import styles from "../styles/News.module.css";
import Image from "next/image";

const newsData = [
  {
    id: 1,
    image: "https://loremflickr.com/650/500/volleyball,team,action?random=1",
    date: "15 NOV 16:00",
    title:
      "KEITA VERONA'NIN SUPERLEGA'DA TRENTINO ÜZƏRİNDƏ QƏLƏBƏSİNDƏ SƏKKİZ EYS VURDU",
    large: true,
  },
  {
    id: 2,
    image:
      "https://loremflickr.com/301/181/volleyball,player,female,spike?random=2",
    date: "15 NOV 16:00",
    title:
      "Yaponiyada Həftənin Son Oyunlarında yuxarıdan beşinci və aşağıdan beşinci komandalar",
    tags: ["MƏTN", "FOTO"],
  },
  {
    id: 3,
    image:
      "https://loremflickr.com/301/181/volleyball,player,male,spike?random=3",
    date: "15 NOV 16:00",
    title:
      "Aluron, PlusLiga-nın açılış oyununda Jastrzebski-ni qəbul etdi, çempion Lublin məğlub olma...",
    tags: ["MƏTN", "VİDEO"],
  },
  {
    id: 4,
    image:
      "https://loremflickr.com/301/181/volleyball,team,celebrating?random=4",
    date: "15 NOV 16:00",
    title:
      "Superliqanın dördüncü oyunundan sonra Osasko, Minas və Flamenqo məğlub olmadı",
    tags: ["MƏTN"],
  },
  {
    id: 5,
    image:
      "https://loremflickr.com/301/181/volleyball,player,female,celebrating?random=5",
    date: "15 NOV 16:00",
    title:
      "Ən çox qol vuranların dueli Tauron Liqasının altıncı oyununu vuranlandığı xəbər",
    tags: ["MƏTN", "VİDEO", "FOTO"],
  },
];

const NewsPage = () => {
  const largeNews = newsData.find((news) => news.large);
  const allSmall = newsData.filter((news) => !news.large);

  // YUXARI: yanında duran 4 kart
  const sideSmall = allSmall.slice(0, 4);

  // ALTI: 12 kart (data az olsa, dövr etdirib 12-yə tamamlayır)
  const bottomSmall = Array.from({ length: 12 }, (_, i) => {
    const base = allSmall[i % allSmall.length];

    // eyni şəkillər düşməsin deyə random parametrini dəyişirik
    const newImage =
      typeof base.image === "string"
        ? base.image.replace(/random=\d+/, `random=${100 + i}`)
        : base.image;

    return {
      ...base,
      id: `bottom-${i}-${base.id}`, // unik key
      image: newImage,
    };
  });

  const renderSmallCard = (news) => (
    <div key={news.id} className={styles.smallCard}>
      <div className={styles.smallCardImageContainer}>
        <Image
          src={news.image}
          alt={news.title}
          layout="fill"
          objectFit="cover"
          className={styles.cardImage}
        />
        <div className={styles.tags}>
          {(news.tags ?? []).map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag === "MƏTN" && (
                <Image
                  src="/img/text_icon.svg"
                  alt="Text"
                  width={16}
                  height={16}
                />
              )}
              {tag === "VİDEO" && (
                <Image
                  src="/img/video_icon.svg"
                  alt="Video"
                  width={16}
                  height={16}
                />
              )}
              {tag === "FOTO" && (
                <Image
                  src="/img/foto_icon.svg"
                  alt="Foto"
                  width={16}
                  height={16}
                />
              )}
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.smallCardContent}>
        <div className={styles.date}>
          <span className={styles.datePart}>
            {news.date.split(" ")[0]} {news.date.split(" ")[1]}
          </span>
          <span className={styles.timePart}>{news.date.split(" ")[2]}</span>
        </div>
        <p>{news.title}</p>
      </div>
    </div>
  );

  return (
    <>
      <div className={styles.header}>
        <h2 className={`${styles.title} container`}>Xəbərlər</h2>
        <div className={`${styles.tabBar} container`}>
          <div className={styles.tabs}>
            <span className={styles.activeTab}>Bütün Xəbərlər</span>
          </div>
          <div className={styles.tabs}>
            <span>Bütün Xəbərlər</span>
          </div>
          <div className={styles.tabs}>
            <span>Bütün Xəbərlər</span>
          </div>
        </div>
      </div>

      <div className={styles.newsSection}>
        <div className="container">
          <div className={styles.newsGrid}>
            {/* Yuxarı blok: Large + 4 small */}
            {largeNews && (
              <div className={styles.largeCard}>
                <Image
                  src={largeNews.image}
                  alt={largeNews.title}
                  layout="fill"
                  objectFit="cover"
                  className={styles.cardImage}
                />
                <div className={styles.cardOverlay}></div>
                <div className={styles.largeCardContent}>
                  <div className={styles.date}>
                    <span className={styles.datePart}>
                      {largeNews.date.split(" ")[0]}{" "}
                      {largeNews.date.split(" ")[1]}
                    </span>
                    <span className={styles.timePart}>
                      {largeNews.date.split(" ")[2]}
                    </span>
                  </div>
                  <h3>{largeNews.title}</h3>
                </div>
              </div>
            )}

            <div className={styles.smallCardsGrid}>
              {sideSmall.map(renderSmallCard)}
            </div>

            {/* Alt blok: 12 small (full width) */}
            <div className={styles.bottomCardsGrid}>
              {bottomSmall.map(renderSmallCard)}
            </div>
          </div>
          <div className={styles.pager}>
            <button className={styles.prevButton}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M7.60104 9.41073L14.7559 2.2559L13.5773 1.07739L6.42252 8.23222C6.41183 8.24291 6.40114 8.25359 6.39047 8.26427C6.14053 8.5141 5.89763 8.75691 5.72426 8.98413C5.52882 9.2403 5.34511 9.57193 5.34511 9.99998C5.34511 10.428 5.52882 10.7597 5.72426 11.0158C5.89762 11.243 6.14051 11.4858 6.39044 11.7357C6.40112 11.7463 6.41182 11.757 6.42253 11.7677L13.5773 18.9226L14.7559 17.7441L7.60104 10.5892C7.3066 10.2948 7.1463 10.132 7.0493 10.0049C7.04804 10.0032 7.0468 10.0016 7.0456 9.99998C7.0468 9.99838 7.04804 9.99676 7.0493 9.9951C7.1463 9.86796 7.3066 9.70516 7.60104 9.41073Z"
                  fill="#5B6D8A"
                />
              </svg>
            </button>
            <button className={`${styles.number_pager} ${styles.activePager}`}>1</button>
            <button className={styles.number_pager}>2</button>
            <button className={styles.number_pager}>3</button>
            <button className={styles.number_pager}>...</button>
            <button className={styles.number_pager}>274</button>
            <button className={styles.nextButton}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M12.399 9.41073L5.24414 2.2559L6.42265 1.07739L13.5775 8.23222C13.5882 8.24291 13.5989 8.25359 13.6095 8.26427C13.8595 8.5141 14.1024 8.75691 14.2757 8.98413C14.4712 9.2403 14.6549 9.57193 14.6549 9.99998C14.6549 10.428 14.4712 10.7597 14.2757 11.0158C14.1024 11.243 13.8595 11.4858 13.6096 11.7357C13.5989 11.7463 13.5882 11.757 13.5775 11.7677L6.42265 18.9226L5.24414 17.7441L12.399 10.5892C12.6934 10.2948 12.8537 10.132 12.9507 10.0049C12.952 10.0032 12.9532 10.0016 12.9544 9.99998C12.9532 9.99838 12.952 9.99676 12.9507 9.9951C12.8537 9.86796 12.6934 9.70516 12.399 9.41073Z"
                  fill="#5B6D8A"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewsPage;
