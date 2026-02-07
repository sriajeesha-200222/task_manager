import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Edit.css";

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "",
  });

  const fetchTask = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/data/${id}`);
      setTask(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTask();
  }, []);

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/data/${id}`, task);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="edit-task-overlay">
      <div className="edit-task-modal">
        <div className="edit-task-header">
          <h2 className="edit-task-title">Edit Task</h2>
          <button
            className="edit-task-close-btn"
            onClick={() => navigate("/")}
          >
            ✕
          </button>
        </div>

        <form className="edit-task-form" onSubmit={handleSubmit}>
          <label className="edit-task-label">Task Title</label>
          <input
            type="text"
            name="title"
            value={task.title}
            onChange={handleChange}
            className="edit-task-input"
            required
          />

          <label className="edit-task-label">Description (Optional)</label>
          <textarea
            name="description"
            value={task.description}
            onChange={handleChange}
            className="edit-task-textarea"
          ></textarea>

          <label className="edit-task-label">Priority</label>
          <select
            name="priority"
            value={task.priority}
            onChange={handleChange}
            className="edit-task-select"
           
          >
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>

          <div className="edit-task-actions">
            <button type="submit" className="edit-task-update-btn" onClick={() => navigate("/tasks")}>
              Update Task
            </button>
            <button
              type="button"
              className="edit-task-cancel-btn"
              onClick={() => navigate("/tasks")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTask;