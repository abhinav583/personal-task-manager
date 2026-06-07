import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {

  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  const fetchTasks = async () => {

    try {

      const response =
        await axios.get(
          "https://personal-task-manager-backened.onrender.com/tasks"
        );

      setTasks(response.data);

    } catch (error) {

      console.error(error);

    }

  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (task) => {

    try {

      await axios.post(
        "https://personal-task-manager-backened.onrender.com/tasks",
        task
      );

      fetchTasks();

    } catch (error) {

      console.error(error);

    }

  };
  const deleteTask = async (id) => {
  try {

    await axios.delete(
      `https://personal-task-manager-backened.onrender.com/tasks/${id}`
    );

    fetchTasks();

  } catch (error) {

    console.error(error);

  }
};
const toggleTask = async (task) => {

  try {

    await axios.put(
      `https://personal-task-manager-backened.onrender.com/tasks/${task.id}`,
      {
        completed: !task.completed
      }
    );

    fetchTasks();

  } catch (error) {

    console.error(error);

  }

};
const filteredTasks = tasks.filter((task) => {

  if (filter === "Active") {
    return !task.completed;
  }

  if (filter === "Completed") {
    return task.completed;
  }

  return true;

});

  return (
  <div className="container"
    style={{
      maxWidth: "800px",
      margin: "0 auto",
      padding: "20px",
      textAlign: "center"
    }}
  >
      <div className="container"
  style={{
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px"
  }}
></div>

      <h1>
        Personal Task Manager
      </h1>

      <TaskForm
        onAddTask={addTask}
      />
      <div className="container">
        <p>
  Active:
  {
    tasks.filter(
      task => !task.completed
    ).length
  }

  {" | "}

  Completed:
  {
    tasks.filter(
      task => task.completed
    ).length
  }
</p>

  <button
    onClick={() => setFilter("All")}
  >
    All
  </button>

  <button
    onClick={() => setFilter("Active")}
  >
    Active
  </button>

  <button
    onClick={() => setFilter("Completed")}
  >
    Completed
  </button>

</div>

<br />

      <TaskList
        tasks={filteredTasks}
        onDelete={deleteTask}
        onToggle={toggleTask}
      />

    </div>
  );
}

export default App;