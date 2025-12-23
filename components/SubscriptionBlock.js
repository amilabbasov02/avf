import React from "react";
import styles from "./SubscriptionBlock.module.css";

const SubscriptionBlock = () => {
  return (
    <div className={styles.subscriptionBlock}>
      <div className={styles.container}>
        <div className={styles.text_block}>
          <p className={styles.introText}>
            Bütün ən son xəbərləri bilmək və AVF.az endirim və promosyonlarından
            yararlanmaq istəyirsiniz?
          </p>
          <h2 className={styles.title}>
            YENİLİKLƏRDƏN XƏBƏRDAR OLMAQ ÜÇÜN ABUNƏ OLUN.
          </h2>
        </div>
        <div className={styles.subscriptionForm}>
          <input
            type="email"
            placeholder="E-poçt ünvanınızı daxil edin"
            className={styles.emailInput}
          />
          <button className={styles.subscribeButton}>ABUNƏ OL</button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionBlock;
