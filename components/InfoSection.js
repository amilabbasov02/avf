import React from 'react';
import styles from './InfoSection.module.css';
import Image from 'next/image';
import Link from 'next/link';

const InfoSection = () => {
  return (
    <div className={styles.infoSection}>
      <div style={{ width: '80%', margin: '0 auto' }} className="container">
        <div className={styles.infoGrid}>
          {/* Left Card - Dark Theme */}
          <div className={styles.infoCard + ' ' + styles.darkCard}>
            <div className={styles.cardIcon}>
              <Image src="/img/ball.svg" alt="Ball Icon" width={96} height={96} />
            </div>
            <h3 className={styles.cardTitle}>KOMANDAYA QOŞULMAQ ÜÇÜN MÜRACIƏT ET</h3>
            <Link href="#" className={styles.cardButton + ' ' + styles.darkButton}>
              MÜRACIƏT ET
            </Link>
          </div>

          {/* Right Card - Light Theme */}
          <div className={styles.infoCard + ' ' + styles.lightCard}>
            <div className={styles.cardIcon}>
              <Image src="/img/coupon.svg" alt="Coupon Icon" width={96} height={96} />
            </div>
            <h3 className={styles.cardTitle}>BİLET SATIŞI HAQQINDA ƏTRAFLI MƏLUMAT</h3>
            <Link href="#" className={styles.cardButton + ' ' + styles.lightButton}>
              DAHA ÇOX ÖYRƏN
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoSection;