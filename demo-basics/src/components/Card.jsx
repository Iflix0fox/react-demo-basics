import styles from "./Card.module.css";
import { useNavigate } from "react-router";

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
  handleDelete,
}) => {
  const navigate = useNavigate();

  return (
    <div className={styles.card}>
      <button onClick={() => toggleFavourite(id)}>Toggle Favourite</button>
      <button onClick={() => handleDelete(id)}>Delete</button>
      <div className={styles.name}>{name}</div>
      <div className={styles.title}>Title: {title}</div>
      <div className={styles.age}>Age: {age}</div>
      <div className={styles.salary}>Salary: {salary}</div>
      <div className={styles.phone}>Phone: {phone}</div>
      <div className={styles.email}>Email: {email}</div>
      <div className={styles.animal}>Animal: {animal}</div>
      <div className={styles.favourite}>{isFavourite && <span>❤️</span>}</div>
      <button onClick={() => navigate(`/employees/${id}`)}>
        view employee
      </button>
    </div>
  );
};

export default Card;
