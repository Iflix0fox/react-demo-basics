import styles from "./Footer.module.css";

const Footer = ({ count, setCount }) => {
  return (
    <footer className={styles.footer}>
      <p>© 2025 WP25K</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </footer>
  );
};

export default Footer;
