import styles from "./Card.module.css";
import { useNavigate } from "react-router";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import FavoriteIcon from "@mui/icons-material/Favorite";

// Card component to display employee details
const Card = ({
  name = "Example Name",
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
      {/* <button onClick={() => toggleFavourite(id)}>Toggle Favourite</button> */}
      <Button
        onClick={() => toggleFavourite(id)}
        variant="contained"
        color="yellow"
        sx={{ padding: "0.5px" }}
        startIcon={<FavoriteIcon />}
      >
        Toggle Favourite{" "}
      </Button>

      {/* <button onClick={() => handleDelete(id)}>Delete</button> */}
      <Button
        onClick={() => handleDelete(id)}
        variant="contained"
        color="secondary"
        sx={{ padding: "0.5px" }}
        startIcon={<DeleteIcon />}
      >
        Delete
      </Button>
      <div className={styles.name}>{name}</div>
      <div className={styles.title}>Title: {title}</div>
      <div className={styles.age}>Age: {age}</div>
      <div className={styles.salary}>Salary: {salary}</div>
      <div className={styles.phone}>Phone: {phone}</div>
      <div className={styles.email}>Email: {email}</div>
      <div className={styles.animal}>Animal: {animal}</div>
      <div className={styles.favourite}>{isFavourite && <span>❤️</span>}</div>
      {/* <button onClick={() => navigate(`/employees/${id}`)}>
        view employee
      </button> */}
      <Button
        onClick={() => navigate(`/employees/${id}`)}
        variant="contained"
        color="green"
        sx={{ padding: "0.5px" }}
        startIcon={<VisibilityIcon />}
      >
        view employee
      </Button>
    </div>
  );
};

// PropTypes validation
Card.protoTypes = {
  name: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  isFavourite: PropTypes.bool,
  handleDelete: PropTypes.func.isRequired,
  toggleFavourite: PropTypes.func.isRequired,
};

export default Card;
