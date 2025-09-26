import { useState } from "react";
import styles from "./Header.module.css";
import { Link } from "react-router-dom";

import UserMenu from "../common/UserMenu/UserMenu";

import Logo from "../../assets/icons/logo.svg";
import Search from "../../assets/icons/search.svg";
import Cart from "../../assets/icons/cart.svg";

const Header = () => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const toggleUserMenuStatus = () => {
    return setIsUserMenuOpen(!isUserMenuOpen);
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.header__wrapper}`}>
        <Link to={"/"} className={styles.logo}>
          <img src={Logo} alt="logo" />
        </Link>
        <div className={styles.header__search}>
          <button className={styles["header__search--icon"]}>
            <img src={Search} alt="search" />
          </button>
          <input className={styles["header__search--input"]} type="text" placeholder="Search in products..." />
        </div>
        <div className={styles.header__buttons}>
          <UserMenu 
            isMenuOpen={isUserMenuOpen} 
            statusOpenMenu={toggleUserMenuStatus}
          />
          <Link className={styles["header__buttons--cart"]} to={"/cart"}>
            <span className={styles.cart__count}>3</span>
            <img src={Cart} alt="cart" />
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header;
