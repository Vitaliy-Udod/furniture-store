import { Link } from "react-router";
import styles from "./Logo.module.css";

export default function Logo() {
  return (
    <Link to="/" className={styles.logo}>
      <img src="/logo.svg" alt="logo" className={styles.logo__img} />
      <span className={styles.logo__text}>Furniture Line</span>
    </Link>
  );
}
