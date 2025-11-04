import styles from "./Card.module.css";

const Card = ({
  name,
  title,
  age,
  salary,
  phone,
  email,
  animal,
  isFavourite,
  toggleFavourite,
  id,
}) => {
  return (
    <div className={styles.card}>
      <button onClick={() => toggleFavourite(id)}>Toggle Favourite</button>
      <div className={styles.name}>{name}</div>
      <div className={styles.title}>Title: {title}</div>
      <div className={styles.age}>Age: {age}</div>
      <div className={styles.salary}>Salary: {salary}</div>
      <div className={styles.phone}>Phone: {phone}</div>
      <div className={styles.email}>Email: {email}</div>
      <div className={styles.animal}>Animal: {animal}</div>
      <div className={styles.favourite}>{isFavourite && <span>❤️</span>}</div>
    </div>
  );
};

export default Card;
