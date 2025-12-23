import React from "react";
import styles from "./SponsorsSection.module.css";
import Image from "next/image";

const SponsorsSection = () => {
  // Array of sponsors - in a real application this might come from an API or CMS
  const sponsors = [
    { id: 1, name: "Sponsor 1", logo: "/img/sponsor_logo.png" },
    { id: 2, name: "Sponsor 2", logo: "/img/sponsor_logo.png" },
    { id: 3, name: "Sponsor 3", logo: "/img/sponsor_logo.png" },
    { id: 4, name: "Sponsor 4", logo: "/img/sponsor_logo.png" },
    { id: 5, name: "Sponsor 5", logo: "/img/sponsor_logo.png" },
    { id: 6, name: "Sponsor 6", logo: "/img/sponsor_logo.png" },
    { id: 7, name: "Sponsor 7", logo: "/img/sponsor_logo.png" },
    { id: 8, name: "Sponsor 8", logo: "/img/sponsor_logo.png" },    { id: 1, name: "Sponsor 1", logo: "/img/sponsor_logo.png" },
    { id: 9, name: "Sponsor 2", logo: "/img/sponsor_logo.png" },
    { id: 10, name: "Sponsor 3", logo: "/img/sponsor_logo.png" },
    { id: 11, name: "Sponsor 4", logo: "/img/sponsor_logo.png" },
    { id: 12, name: "Sponsor 5", logo: "/img/sponsor_logo.png" },
    { id: 13, name: "Sponsor 6", logo: "/img/sponsor_logo.png" },
    { id: 14, name: "Sponsor 7", logo: "/img/sponsor_logo.png" },
    { id: 15, name: "Sponsor 8", logo: "/img/sponsor_logo.png" },
  ];

  return (
    <div className={styles.sponsorsSection}>
      <div style={{ width: "80%", margin: "0 auto" }} className="container">
        <h2 className={styles.sectionTitle}>SPONSORLAR</h2>
      </div>
      <div className={styles.sponsorsGrid}>
        {sponsors.map((sponsor) => (
          <div key={sponsor.id} className={styles.sponsorItem}>
            <Image
              src={sponsor.logo}
              alt={sponsor.name}
              width={150}
              height={60}
              className={styles.sponsorLogo}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SponsorsSection;
