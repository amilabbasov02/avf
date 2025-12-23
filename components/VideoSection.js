import React, { useState } from 'react';
import styles from './VideoSection.module.css';
import Image from 'next/image';
import Link from 'next/link';

const videoData = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=650&h=400&fit=crop&q=80',
    title: 'SUPERLİQANIN DÖRDÜNCÜ OYUNUNDAN SONRA OSASKO, MINAS VƏ FLAMENQO MƏĞLUB OLMADI',
    main: true,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1574271143515-5cddf8da19be?w=144&h=88&fit=crop&q=80',
    title: 'Aluron Kedzierzyn-Kozleda ZAKSA-nı məğlub etdi',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1519311965067-36d3e5f33d39?w=144&h=88&fit=crop&q=80',
    title: 'Superliqanın dördüncü oyunundan sonra Osasko, Minas və Flamenqo məğlub olmadı',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1553005746-5be97af86fe8?w=144&h=88&fit=crop&q=80',
    title: 'Holting Nilsson & Andersson ilk dəfə dünyanın ilk üçlüyünə daxil olub',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1591491563481-7b0764bb8415?w=144&h=88&fit=crop&q=80',
    title: 'Superliqanın dördüncü oyunundan sonra Osasko, Minas və Flamenqo məğlub olmadı',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1562552052-c72ceddf93dc?w=144&h=88&fit=crop&q=80',
    title: 'Keyptaun qadınların yarımfinalında Tina və',
  },
];

const VideoSection = () => {
  const defaultMainVideo = videoData.find(video => video.main);
  const videoList = videoData.filter(video => !video.main);
  
  const [activeVideo, setActiveVideo] = useState(defaultMainVideo);
  const [activeVideoId, setActiveVideoId] = useState(defaultMainVideo.id);

  const handleMouseEnter = (video) => {
    setActiveVideo(video);
    setActiveVideoId(video.id);
  };

  // We're removing the handleMouseLeave function to keep the last hovered video active

  return (
    <div className={styles.videoSection}>
      <div style={{ width: '80%', margin: '0 auto' }} className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>AVF <span>VIDEOLAR</span></h2>
          <Link href="#" className={styles.viewMoreButton}>DAHA ÇOX &#62;</Link>
        </div>
        <div className={styles.videoGrid}>
          {activeVideo && (
            <div className={styles.mainVideo}>
              <div className={styles.mainVideoImageContainer}>
                <Image src={activeVideo.image} alt={activeVideo.title} layout="fill" objectFit="cover" />
                <div className={styles.playButton}>
                  <div className={styles.playButtonCircle}>
                    <Image src="/img/video_play.svg" alt="Play" width={48} height={48} />
                  </div>
                </div>
              </div>
              <h3 className={styles.mainVideoTitle}>{activeVideo.title}</h3>
            </div>
          )}
          <div className={styles.videoList}>
            {videoList.map(video => (
              <div 
                key={video.id} 
                className={`${styles.videoListItem} ${video.id === activeVideoId ? styles.active : ''}`}
                onMouseEnter={() => handleMouseEnter(video)}
              >
                <div className={styles.videoThumbnail}>
                  <Image src={video.image} alt={video.title} width={144} height={88} objectFit="cover" />
                  <div className={styles.playButtonSmall}>
                    <Image src="/img/video_play.svg" alt="Play" width={32} height={32} />
                  </div>
                </div>
                <p>{video.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoSection;
