import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.link}>
        Home
      </Link>
      <Link to="/mutable-vs-immutable" className={styles.link}>
        Mutable vs Immutable
      </Link>
      <Link to="/use-state" className={styles.link}>
        useState
      </Link>
      <Link to="/use-reducer" className={styles.link}>
        useReducer
      </Link>
      <Link to="/use-context" className={styles.link}>
        useContext
      </Link>
      <Link to="/shopping-cart" className={styles.link}>
        Shop
      </Link>
    </nav>
  );
}
