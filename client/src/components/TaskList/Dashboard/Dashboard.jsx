import React, { useState, useEffect } from "react";
import { GoTasklist } from "react-icons/go";
import { IoIosRadioButtonOn } from "react-icons/io";
import "./Dashboard.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiSidebar } from "react-icons/fi";
import { IoMdCheckboxOutline } from "react-icons/io";
import { SiTicktick } from "react-icons/si";
import { FaArrowRightFromBracket } from "react-icons/fa6";
import { MdOutlineDashboard } from "react-icons/md";

const Dashboard = () => {
  const nav = useNavigate();

  const [newData, setNewData] = useState({
    title: "",
    description: "",
    priority: "low",
    
  });

  const [tasks, setTasks] = useState([]);

 
  const handleChange = (e) => {
    setNewData({ ...newData, [e.target.name]: e.target.value });
  };


  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:8085/task/get");
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      

      const newTask = {
       
        ...newData
        
      };

      await axios.post("http://localhost:8085/task/create", newTask);
      setNewData({ title: "", description: "", priority: "low", status: "pending" });
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const pendingTasks = tasks.filter((t) => t.status === "pending").length;

  return (
    <div className="sidebar-container">
   
      <input type="checkbox" id="sidebar-toggle" className="sidebar-checkbox" />

      <div className="left-side">
        <div className="left-top">
          <h3 className="brand">
            <IoMdCheckboxOutline /> TaskFlow
          </h3>

          <h4 className="menu-item" onClick={() => nav("/tasks")}>
            <SiTicktick /> Tasks
          </h4>

          <h4 className="menu-item active" onClick={() => nav("/dashboard")}>
            <MdOutlineDashboard /> Dashboard
          </h4>

          <hr />
        </div>

        <div className="left-bottom">
          <p className="logout" onClick={() => nav("/login")}>
            <FaArrowRightFromBracket /> Logout
          </p>
        </div>
      </div>

     
      <div className="right-side">
        <label htmlFor="sidebar-toggle" className="sidebar-toggle">
          <FiSidebar />
        </label>
        <hr />

        <h1>Dashboard</h1>
        <p>Welcome to TaskFlow — Your productivity companion</p>

        <div className="dashboard-container">
          <div className="card total">
            <div className="icon"><GoTasklist /></div>
            <div>
              <h3>Total Tasks</h3>
              <p>{totalTasks}</p>
            </div>
          </div>

          <div className="card completed">
            <div className="icon"><IoIosRadioButtonOn /></div>
            <div>
              <h3>Completed</h3>
              <p>{completedTasks}</p>
            </div>
          </div>

          <div className="card pending">
            <div className="icon"><IoIosRadioButtonOn /></div>
            <div>
              <h3>Pending</h3>
              <p>{pendingTasks}</p>
            </div>
          </div>
        </div>

       
        <h4>Create New Task</h4>
        <form className="form" onSubmit={handleAdd}>
          <div>
            <label htmlFor="title">Task Title</label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Enter task title"
              value={newData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="description">Description (optional)</label>
            <input
              type="text"
              id="description"
              name="description"
              placeholder="Add more details"
              value={newData.description}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="priority">Priority</label>
            <select
              name="priority"
              id="priority"
              value={newData.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <button type="submit" onClick={()=>{nav("/tasks")}}>Add Task</button>
        </form>
      </div>
    </div>
  );
};

export default Dashboard;
