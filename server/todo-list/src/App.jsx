import { useState } from "react";
import TaskList from "./TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Quét nhà", completed: false },
    { id: 2, text: "Nấu cơm", completed: false },
    { id: 3, text: "Học bài", completed: false },
  ]);

  // Hàm thêm công việc
  const addTask = () => {
    const text = prompt("Nhập công việc mới:");
    if (text) {
      const newTask = {
        id: Date.now(),
        text,
        completed: false,
      };
      setTasks([...tasks, newTask]);
    }
  };

  // Hàm cập nhật (toggle completed)
  const updateTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Hàm xoá công việc
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="app">
      <h1>Quản lý công việc</h1>
      <button className="add-btn" onClick={addTask}>
        + Thêm công việc
      </button>
      <TaskList tasks={tasks} onUpdate={updateTask} onDelete={deleteTask} />
    </div>
  );
}

export default App;
