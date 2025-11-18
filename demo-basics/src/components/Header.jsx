import { Link } from "react-router";
import styles from "./Header.module.css";

const Header = () => {
  return (
    <header
      className={styles.header}
      style={{ display: "flex", justifyContent: "space-between" }}
    >
      <h1>HR-App</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/todos">Todos</Link>
      </nav>
    </header>
  );
};

export default Header;
