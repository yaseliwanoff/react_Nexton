import NoImage from '../../ui/NoImage';
import styles from "./ProductCard.module.css";
import ProductIcon from "../../../assets/icons/product.svg";
import Star from "../../../assets/icons/star.svg";

import { Link } from 'react-router-dom';

const ProductCard = ({ image, title, price, oldPrice, company, reviews, stars }) => {
  return (
    <Link to={"#"} className='product'>
      <div className={styles.product__block}>
        <button className={`${styles.product__button}`}>
          <img src={ProductIcon} alt="add to cart" />
        </button>
        <NoImage item={image} alt={title} className={styles.product__image} />
      </div>
      <div className={styles.product__texts}>
        <div className={styles["product__block--text"]}>
          <div>
            <h3 className={styles.product__title}>{title}</h3>
            <p className={styles.product__company}>{company}</p>
          </div>
          <div className={styles.price__block}>
            <p className={styles.product__price}>${price}</p>
            <p className={styles.product__oldPrice}>${oldPrice}</p>
          </div>
        </div>
      </div>
      <div className={styles.product__reviews}>
        <div className={styles.product__review}>
          <img src={Star} alt="star" />
          <div className={styles.reviews__info}>
            <p>{stars}</p>
            <span>({reviews})</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard
