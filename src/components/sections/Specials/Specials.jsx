import styles from "./Specials.module.css";
import Man from "../../../assets/jpg/bg-image.jpg";

const Specials = () => {
  return (
    <section className="container overflow">
      <div className={styles.specials__blocks}>
        <div className={styles.specials__texts}>
          <p className={styles.specials__subtitle}>100% Original Products</p>
          <h2 className={styles.specials__title}>The All New Fashion Collection Items</h2>
          <p className={styles.specials__description}>Starting from: $59.99</p>
          <button className={styles.specials__btn}>Shop now</button>
        </div>
        <img src={Man} alt="man image" />
      </div>
    </section>
  )
}

export default Specials;
