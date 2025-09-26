import { Link } from "react-router-dom";

import styles from "./Footer.module.css";
import logo from "../../assets/icons/logo.svg";
import facebook from "../../assets/icons/facebook.svg";
import youtube from "../../assets/icons/youtube.svg";
import telegram from "../../assets/icons/telegram.svg";
import twitter from "../../assets/icons/twitter.svg";
import visa from "../../assets/icons/visa.svg";
import paypal from "../../assets/icons/paypal.svg";
import stripe from "../../assets/icons/stripe.svg";
import verisign from "../../assets/icons/verisign.svg";

export default function Footer() {
  return (
    <footer className="container overflow">
      <div className={styles.footer__top}>
        <div>
          <img src={logo} alt="logo" />
          <div className={styles.socials}>
            <Link to={"#"}>
              <img src={facebook} alt="facebook" />
              Facebook
            </Link>
            <Link to={"#"}>
              <img src={youtube} alt="youtube" />
              Youtube
            </Link>
            <Link to={"#"}>
              <img src={telegram} alt="telegram" />
              Telegram
            </Link>
            <Link to={"#"}>
              <img src={twitter} alt="twitter" />
              Twitter
            </Link>
          </div>
        </div>
        <div>
          <h3 className={styles["footer__menu--title"]}>Getting started</h3>
          <nav>
            <ul className={styles["footer__menu--list"]}>
              <li className={styles["footer__menu--item"]}>
                <Link to={"#"}>Release Notes</Link>
              </li>
              <li className={styles["footer__menu--item"]}>
                <Link to={"#"}>Upgrade Guide</Link>
              </li>
              <li className={styles["footer__menu--item"]}>
                <Link to={"#"}>Browser Support</Link>
              </li>
              <li className={styles["footer__menu--item"]}>
                <Link to={"#"}>Dark Mode</Link>
              </li>
            </ul>
          </nav>
        </div>
        <div>
          <h3 className={styles["footer__menu--title"]}>Getting started</h3>
          <nav>
            <ul className={styles["footer__menu--list"]}>
              <li className={styles["footer__menu--item"]}>
                <Link to={"#"}>Release Notes</Link>
              </li>
              <li className={styles["footer__menu--item"]}>
                <Link to={"#"}>Upgrade Guide</Link>
              </li>
              <li className={styles["footer__menu--item"]}>
                <Link to={"#"}>Browser Support</Link>
              </li>
              <li className={styles["footer__menu--item"]}>
                <Link to={"#"}>Dark Mode</Link>
              </li>
            </ul>
          </nav>
        </div>
        <div>
          <h3 className={styles["footer__menu--title"]}>Getting started</h3>
          <nav>
            <ul className={styles["footer__menu--list"]}>
              <li className={styles["footer__menu--item"]}>
                <Link to={"#"}>Release Notes</Link>
              </li>
              <li className={styles["footer__menu--item"]}>
                <Link to={"#"}>Upgrade Guide</Link>
              </li>
              <li className={styles["footer__menu--item"]}>
                <Link to={"#"}>Browser Support</Link>
              </li>
              <li className={styles["footer__menu--item"]}>
                <Link to={"#"}>Dark Mode</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <div className={styles.footer__bottom}>
        <p className={styles.author}>Nexton eCommerce. © 2024</p>
        <div className={styles.companys}>
          <Link to={"#"}>
            <img src={visa} alt="visa" />
          </Link>
          <Link to={"#"}>
            <img src={paypal} alt="paypal" />
          </Link>
          <Link to={"#"}>
            <img src={stripe} alt="stripe" />
          </Link>
          <Link to={"#"}>
            <img src={verisign} alt="vesign" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
