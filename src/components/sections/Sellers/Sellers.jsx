import ProductCard from "../../products/ProductCard/ProductCard";

import styles from "./Sellers.module.css"
import TestProductImage from "../../../assets/jpg/test-product.jpg"

const productData = [
  {
    "image": TestProductImage,
    "title": "Black Automatic Watch",
    "price": "169.99",
    "oldPrice": "199.99",
    "company": "Accessories",
    "reviewsCount": "98",
    "starReviews": "4.7",
  },
  {
    "image": TestProductImage,
    "title": "Black Automatic Watch",
    "price": "169.99",
    "oldPrice": "199.99",
    "company": "Accessories",
    "reviewsCount": "98",
    "starReviews": "4.7",
  },
  {
    "image": TestProductImage,
    "title": "Black Automatic Watch",
    "price": "169.99",
    "oldPrice": "199.99",
    "company": "Accessories",
    "reviewsCount": "98",
    "starReviews": "4.7",
  },
  {
    "image": TestProductImage,
    "title": "Black Automatic Watch",
    "price": "169.99",
    "oldPrice": "199.99",
    "company": "Accessories",
    "reviewsCount": "98",
    "starReviews": "4.7",
  },
];

const Sellers = () => {
  return (
    <section className="container overflow">
      <div className={styles.sellers__wrapper}>
        <h2 className={styles["sellers__wrapper--title"]}>Best Sellers. <span>Best selling of the month</span></h2>
        <div className={styles.sellers__grid}>
          {productData.map((product, index) => (
            <ProductCard
              key={index}
              image={product.image}
              title={product.title}
              price={product.price}
              oldPrice={product.oldPrice}
              company={product.company}
              reviews={product.reviewsCount}
              stars={product.starReviews}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Sellers;
