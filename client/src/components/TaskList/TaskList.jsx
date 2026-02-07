import React, { useState} from "react";
import { useNavigate } from "react-router-dom"
import "./TaskList.css";
import Tasks from "./Tasks/Tasks";
import { FiSidebar } from "react-icons/fi";
import { IoMdCheckboxOutline } from "react-icons/io";
import { SiTicktick } from "react-icons/si";
import { FaArrowRightFromBracket } from "react-icons/fa6";
import { MdOutlineDashboard } from "react-icons/md";
import Dashboard from "./Dashboard/Dashboard";
import Edit from "./Edit/Edit";

const TaskList = () => {
  // track which page is active (Tasks or Dashboard)
  const [activePage, setActivePage] = useState("tasks");

  const nav =useNavigate();

  return (
    <div className="sidebar-container">
      {/* hidden checkbox to control toggle */}
      <input type="checkbox" id="sidebar-toggle" className="sidebar-checkbox" />

      {/* Left sidebar */}
      <div className="left-side">
        <div className="left-top">
          <h3 className="brand">
            <IoMdCheckboxOutline /> TaskFlow
          </h3>

          {/* Sidebar menu items */}
          <h4
            className={`menu-item ${activePage === "tasks" ? "active" : ""}`}
            onClick={() => setActivePage("tasks")}
          >
            <SiTicktick /> Tasks
          </h4>

          <h4
            className={`menu-item ${activePage === "dashboard" ? "active" : ""}`}
            onClick={() => setActivePage("dashboard")}
          >
            <MdOutlineDashboard /> Dashboard
          </h4>

          <hr />
        </div>

        <div className="left-bottom">
          <p className="logout" onClick={()=>{nav("/login")}}>
            <FaArrowRightFromBracket /> Logout
          </p>
        </div>
      </div>

      {/* Right side */}
      <div className="right-side">
        <label htmlFor="sidebar-toggle" className="sidebar-toggle">
          <FiSidebar />
        </label>
        <hr />

        {/* Conditionally render page based on activePage */}
        {activePage === "tasks" && <Tasks />}
        {activePage === "dashboard" && <Dashboard />}
        {/* You can also later add: {activePage === "edit" && <Edit />} */}
      </div>
    </div>
  );
};

export default TaskList;
