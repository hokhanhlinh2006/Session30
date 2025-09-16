import { useState } from "react";
import axios from "axios";

function TaskInput({ onAdd }) {
  const [title, setTitle] = useState("");

  const handleAdd = async () => {
    if (!title.trim()) return;
    const newTask = { title, completed: false };
    const res = await axios.post("http://localhost:5001/tasks", newTask);
    onAdd(res.data); // Cập nhật lên App
    setTitle("");
  };

  return (
    <div className="input-row">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nhập tên công việc..."
      />
      <button onClick={handleAdd}>Thêm</button>
    </div>
  );
}

export default TaskInput;
