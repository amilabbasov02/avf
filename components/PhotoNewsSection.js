import React from 'react';
import styles from './PhotoNewsSection.module.css';
import Image from 'next/image';

const newsData = [
  {
    id: 1,
    image: 'https://loremflickr.com/650/500/volleyball,team,action?random=1',
    date: '15 NOV 16:00',
    title: 'KEITA VERONA\'NIN SUPERLEGA\'DA TRENTINO ÜZƏRİNDƏ QƏLƏBƏSİNDƏ SƏKKİZ EYS VURDU',
    large: true,
  },
  {
    id: 2,
    image: 'https://loremflickr.com/301/181/volleyball,player,female,spike?random=2',
    date: '15 NOV 16:00',
    title: 'Yaponiyada Həftənin Son Oyunlarında yuxarıdan beşinci və aşağıdan beşinci komandalar',
    tags: ['MƏTN', 'FOTO'],
  },
  {
    id: 3,
    image: 'https://loremflickr.com/301/181/volleyball,player,male,spike?random=3',
    date: '15 NOV 16:00',
    title: 'Aluron, PlusLiga-nın açılış oyununda Jastrzebski-ni qəbul etdi, çempion Lublin məğlub olma...',
    tags: ['MƏTN', 'VİDEO'],
  },
  {
    id: 4,
    image: 'https://loremflickr.com/301/181/volleyball,team,celebrating?random=4',
    date: '15 NOV 16:00',
    title: 'Superliqanın dördüncü oyunundan sonra Osasko, Minas və Flamenqo məğlub olmadı',
    tags: ['MƏTN'],
  },
];

const NewsSection = () => {
  const smallNews = newsData.filter(news => !news.large);

  return (
    <div className={styles.photoNewsSection}>
      <div style={{ width: '80%', margin: '0 auto' }} className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>YERLİ <span>XƏBƏRLƏR</span></h2>
          <button className={styles.viewMoreButton}>DAHA ÇOX &gt;</button>
        </div>
        <div className={styles.newsGrid}>
          {/* Small News Cards */}
          <div className={styles.smallCardsGrid}>
            {smallNews.map(news => (
              <div key={news.id} className={styles.smallCard}>
                <div className={styles.smallCardImageContainer}>
                  <Image src={news.image} alt={news.title} layout="fill" objectFit="cover" className={styles.cardImage} />
                  <div className={styles.tags}>
                    {news.tags.map(tag => (
                      <span key={tag} className={styles.tag}>
                        {tag === 'MƏTN' && <Image src="/img/text_icon.svg" alt="Text" width={16} height={16} />}
                        {tag === 'VİDEO' && <Image src="/img/video_icon.svg" alt="Video" width={16} height={16} />}
                        {tag === 'FOTO' && <Image src="/img/foto_icon.svg" alt="Foto" width={16} height={16} />}
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={styles.smallCardContent}>
                  <div className={styles.date}>
                    <span className={styles.datePart}>{news.date.split(' ')[0]} {news.date.split(' ')[1]}</span>
                    <span className={styles.timePart}>{news.date.split(' ')[2]}</span>
                  </div>
                  <p>{news.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsSection;
