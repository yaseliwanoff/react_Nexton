import { useEffect } from "react";
import { Link } from "react-router-dom";

import styles from "./UserMenu.module.css";
import headerStyles from "../../header/Header.module.css";

import Arrow from "../../../assets/png/arrow.png";
import Profile from "../../../assets/icons/profile.svg";

const UserMenu = ({ isMenuOpen, statusOpenMenu }) => {
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  return (
    <>
      <button className={headerStyles["header__buttons--profile"]} to={"/profile"}>
        <img onClick={statusOpenMenu} src={Profile} alt="profile" />
      </button>
      <div className={`${styles.profile__menu} ${isMenuOpen ? "block" : "hidden invisible"}`}>
        <h2>Your account</h2>
        <p>You must have an account to continue.</p>
        <div className={styles["profile__menu--buttons"]}>
          <Link className={styles.register}>Register</Link>
          <Link className={styles.login}>Login</Link>
        </div>
      </div>
      <div onClick={statusOpenMenu} className={`cursor-pointer ${styles.background} ${isMenuOpen ? styles.block : styles.hidden}`}></div>
    </>
  )
}

export default UserMenu;
