import axios from "axios";
import { useEffect, useState } from "react";

const Todos = () => {
  const [user, setUsers] = useState([]);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/todos").then((respond) => {
      setTodos(respond.data);
    });

    axios.get("https://jsonplaceholder.typicode.com/users").then((respond) => {
      setUsers(respond.data);
    });
  });

  return (
    <>
      <p>todos</p>
    </>
  );
};

export default Todos;
