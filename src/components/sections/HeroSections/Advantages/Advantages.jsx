import AdvantagesTextBlock from "../../../ui/AdvantagesTextBlock";
import styles from "./Advantages.module.css"

import Shipping from "../../../../assets/icons/shipping.svg";
import Return from "../../../../assets/icons/return.svg";
import Worldwide from "../../../../assets/icons/worldwide.svg";
import Police from "../../../../assets/icons/policy.svg";

const AdvantagesBlocks = [
  {
    "icon": Shipping,
    "title": "Free shipping",
    "description": "On orders over $50.00",
  },
  {
    "icon": Return,
    "title": "Very easy to return",
    "description": "Just phone number",
  },
  {
    "icon": Worldwide,
    "title": "Worldwide delivery",
    "description": "Fast delivery worldwide",
  },
  {
    "icon": Police,
    "title": "Refunds policy",
    "description": "60 days return for any reason",
  },
];

const Advantages = () => {
  return (
    <section className="container overflow">
      <div className={styles.advantages__wrapper}>
        {AdvantagesBlocks.map((item, key) => (
          <div className={styles["advantages__wrapper--block"]}>
            <AdvantagesTextBlock 
              key={key}
              icon={item.icon} 
              title={item.title} 
              description={item.description}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Advantages;
