import { useEffect, useState } from "react";
import API from "../api/axios";

const Dashboard = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [title, setTitle] = useState("");

 const fetchTasks = async () => {
  try {
    const res = await API.get("/tasks");
    console.log(res.data);
    setTasks(res.data);
  } catch (err) {
    console.error("Error fetching tasks:", err);
  }
};
  const addTask = async () => {
    await API.post("/tasks", { title });
    fetchTasks();
  };

  const deleteTask = async (id: number) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  useEffect(() => {
  const token = localStorage.getItem("token");

  

  fetchTasks();
}, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>

      <input
        placeholder="New task"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title}
            <button onClick={() => deleteTask(task.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;