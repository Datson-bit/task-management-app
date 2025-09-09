import React, { useState } from "react";
import "./week.scss";
import { Add, NavigateNext, TodayOutlined } from "@mui/icons-material";
import New from "../NewModal/New";
const tasks = [
  {
    id: "task1",
    title: "Research Content Ideas",
    date: "12-07-2025",
    category: "Personal",
  },
  {
    id: "task2",
    title: "Create a database of guest authors",
    date: "12-07-2025",
    category: "Others",
  },
  {
    id: "task3",
    title: "Renew driver's license",
    date: "12-07-2025",
    category: "Personal",
  },
  {
    id: "task4",
    title: "Finish the Backend of your Task Management App",
    date: "12-07-2025",
    category: "Work",
  },
  {
    id: "task5",
    title: "Edit and Upload YouTube Video on Django CRUD",
    date: "13-07-2025",
    category: "Work",
  },
  {
    id: "task6",
    title: "Schedule dentist appointment",
    date: "13-07-2025",
    category: "Personal",
  },
];

const Week = () => {
  const [openTask, setOpenTask] = useState(null);
  const [showEditor, setShowEditor] = useState(false);

  const handleCloseEditor = () => {
    setShowEditor(false);
  };

  const toggleDetails = (id) => {
    setOpenTask(openTask === id ? null : id);
  };

  return (
    <div className="week">
      {" "}
      <p className="title">This Week</p>
      <ul>
        <li
          style={{ border: "1px solid #e6e6e6" }}
          onClick={() => {
            setShowEditor(true);
          }}
        >
          <Add />
          <span style={{ marginLeft: "10px" }}> Add New Task</span>
        </li>
        {tasks.map((task) => (
          <li key={task.id}>
            <input type="checkbox" id={task.id} />
            <label>
              {task.title}
              {openTask === task.id && (
                <div className="details">
                  <div className="left">
                    <TodayOutlined className="icon" />
                    <p>{task.date}</p>
                  </div>
                  <div className="center">
                    <span>2</span>
                    <p>Subtasks</p>
                  </div>
                  <div className="right">
                    <span
                      className="color"
                      style={{
                        backgroundColor:
                          task.category === "Personal"
                            ? "#e74c3c"
                            : task.category === "Work"
                            ? "#3498db"
                            : "#f1c40f",
                      }}
                    ></span>
                    <p>{task.category}</p>
                  </div>
                </div>
              )}
            </label>
            <NavigateNext
              className={`icon ${openTask === task.id ? "rotate" : ""}`}
              onClick={(e) => {
                toggleDetails(task.id);
              }}
            />
          </li>
        ))}
      </ul>
      {showEditor && <New onClose={handleCloseEditor} />}
    </div>
  );
};

export default Week;
