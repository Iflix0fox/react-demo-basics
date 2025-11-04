import styles from "./CardForm.module.css";

const Form = ({ formData, setFormData, handleClick }) => {
  const handleChange = (e) => {
    setFormData((pervState) => {
      return { ...pervState, [e.target.name]: e.target.value };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleClick();
    setFormData({
      title: "",
      name: "",
      age: "",
      salary: "",
      phone: "",
      email: "",
      animal: "",
    });
  };

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label htmlFor="name">Name:</label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <label htmlFor="title">Title:</label>
        <input
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />

        <label htmlFor="age">Age:</label>
        <input
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
        />

        <label htmlFor="salary">Salary:</label>
        <input
          id="salary"
          name="salary"
          value={formData.salary}
          onChange={handleChange}
        />

        <label htmlFor="phone">Phone:</label>
        <input
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />

        <label htmlFor="email">Email:</label>
        <input
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <label htmlFor="animal">Animal:</label>
        <input
          id="animal"
          name="animal"
          value={formData.animal}
          onChange={handleChange}
        />
        <div className={styles.text}>
          <p>Your name is {formData.name}</p>
          <p> Title: {formData.title} </p>
          <p> Age: {formData.age}</p>
          <p> Salary: {formData.salary} </p>
          <p> Phone: {formData.phone} </p>
          <p> Email: {formData.email} </p>
          <p> Animal: {formData.animal} </p>
        </div>
        <button type="submit">Add Employee</button>
      </form>
    </div>
  );
};

export default Form;
