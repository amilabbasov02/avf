import React from 'react';
import ManshetSlider from '../components/ManshetSlider';
import Head from 'next/head';
import GameSlider from '../components/GameSlider';
import TournamentTable from '../components/TournamentTable';
import NewsSection from '../components/NewsSection';
import VideoSection from '../components/VideoSection';
import PhotoNewsSection from '../components/PhotoNewsSection';
import InfoSection from '../components/InfoSection';
import InternationalNewsSection from '../components/InternationalNewsSection';
import SubscriptionBlock from '../components/SubscriptionBlock';
import SponsorsSection from '../components/SponsorsSection';

const HomePage = () => {
  return (
    <div>
      <Head>
        <title>AVF - Azərbaycan Voleybol Federasiyası</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;700&family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet" />
      </Head>

      <GameSlider />
      <ManshetSlider />
      <TournamentTable />
      <NewsSection />
      <VideoSection />
      <PhotoNewsSection />
      <InfoSection />
      <InternationalNewsSection />
      <SponsorsSection />
      <SubscriptionBlock />
    </div>
  );
};

export default HomePage;
