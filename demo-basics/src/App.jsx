import { useState } from "react";
import "./App.css";
import Card from "./components/Card";
import Counter from "./components/Counter";
import Footer from "./components/Footer";
import Header from "./components/Header";
import data from "./data";
import Form from "./components/CardForm";

function App() {
  const [count, setCount] = useState(0);
  const [employees, setEmployees] = useState(data);
  const [formData, setFormData] = useState({
    title: "",
    name: "",
    age: "",
    salary: "",
    phone: "",
    email: "",
    animal: "",
  });

  const handleClick = () => {
    setEmployees([
      ...employees, // make a copy of the existing array
      {
        id: employees.length + 1,
        name: formData.name,
        title: formData.title,
        age: formData.age,
        salary: formData.salary,
        phone: formData.phone,
        email: formData.email,
        animal: formData.animal,
        isFavourite: false,
      },
    ]);
  };

  const toggleFavourite = (id) => {
    const updatedEmployees = employees.map((employee) => {
      if (employee.id && employee.isFavourite === undefined) {
        return { ...employee, isFavourite: false };
      } else if (employee.id === id) {
        return { ...employee, isFavourite: !employee.isFavourite };
      } else {
        return employee;
      }
    });
    setEmployees(updatedEmployees);
  };

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <button onClick={handleClick}>Add Employee</button>
        {employees.map((employee) => (
          <Card
            key={employee.id}
            {...employee}
            toggleFavourite={toggleFavourite}
          />
        ))}
        <Counter count={count} setCount={setCount} />
        <Form
          formData={formData}
          setFormData={setFormData}
          handleClick={handleClick}
        />
      </main>
      <Footer count={count} setCount={setCount} />
    </div>
  );
}

export default App;
