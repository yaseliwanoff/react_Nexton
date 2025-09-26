import styles from "./Hero.module.css";

import Search from "../../../../assets/icons/search-white.svg";

const Hero = () => {
  return (
    <section className={`overflow hero ${styles.hero}`}>
      <div className="container">
        <div className={styles.hero__text}>
          <span className={styles["hero__text--subtitle"]}>Starting from: $49.99</span>
          <h1 className={styles["hero__text--title"]}>Exclusive collection for everyone</h1>
          <button className={styles.hero__button}>Explore now <img src={Search} alt="search" /></button>
        </div>
        <div className={styles.slider}>
          <div className={styles.active}></div>
          <div className={styles.slide}></div>
          <div className={styles.slide}></div>
        </div>
      </div>
    </section>
  )
}

export default Hero;
