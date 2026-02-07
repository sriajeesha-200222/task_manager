import React, { useEffect, useState } from "react";
import "./Tasks.css";
import { CiSearch } from "react-icons/ci";
import { IoIosRadioButtonOff } from "react-icons/io";
import { LuPencil } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { IoMdCheckboxOutline } from "react-icons/io";
import { SiTicktick } from "react-icons/si";
import { MdOutlineDashboard } from "react-icons/md";
import { FaArrowRightFromBracket } from "react-icons/fa6";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { TiTick } from "react-icons/ti";

const Tasks = () => {

  const nav = useNavigate();
  const { id } = useParams();

  const [details, setDetails] = useState([]);

  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:8085/task/get");
      setDetails(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const remove = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/data/${id}`);
      fetchData();
    } catch (error) {
      console.log(error);
    }
  };

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const toggleStatus = async (task) => {
  const updatedStatus = task.status === "completed" ? "pending" : "completed";

  try {
    await axios.patch(`http://localhost:5000/data/${task.id}`, {
      status: updatedStatus,
    });
    fetchData(); 
  } catch (error) {
    console.log(error);
  }
};


  return (
    <div className="sidebar-container">
   
      <div className="left-side">
        <div className="left-top">
          <h3 className="brand">
            <IoMdCheckboxOutline /> TaskFlow
          </h3>

          <h4 className="menu-item" onClick={() => nav("/dashboard")}>
            <MdOutlineDashboard /> Dashboard
          </h4>

          <h4 className="menu-item active" onClick={() => nav("/tasks")}>
            <SiTicktick /> Tasks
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
        <h1>Tasks</h1>
        <p className="subtitle">Manage and track all your tasks</p>

     
        <div className="search-bar">
          <span className="icon">
            <CiSearch />
          </span>
          <input type="text" placeholder="Search tasks..." />
        </div>


        <div className="completion-status">
          <p>
            All <span>{details.length}</span>
          </p>
          <p>
            Pending{" "}
            <span>{details.filter((d) => d.status === "pending").length}</span>
          </p>
          <p>
            Completed{" "}
            <span>{details.filter((d) => d.status === "completed").length}</span>
          </p>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Status</th>
                <th>Title</th>
                <th>Description</th>
                <th>Priority</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {details.map((val) => (
                <tr key={val.id} className={val.status === "completed" ? "completed-task" : ""}>

            
<td onClick={() => toggleStatus(val)} className="status-icon-cell">
  {val.status === "completed" ? (
    <TiTick className="tick-icon" />
  ) : (
    <IoIosRadioButtonOff className="radio-icon" />
  )}
</td>


                  <td>{val.title}</td>
                  <td>{val.description}</td>
                  <td>
                    <span
                      className={`priority-${val.priority.toLowerCase()}`}
                    >
                      {val.priority}
                    </span>
                  </td>
                  <td>{formatDate(val.created)}</td>

                  <td>
                    <button onClick={() => nav(`/edit/${val.id}`)}>
                      <LuPencil />
                    </button>
                    <button
                      onClick={() => remove(val.id)}
                      className="delete-btn"
                    >
                      <RiDeleteBin6Line />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
