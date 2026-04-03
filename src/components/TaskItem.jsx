import React from "react";
import "../App.css";
import "../css/badges.css";

const statusClass = {
  "To Do": "badge-info",
  "In Progress": "badge-warning",
  "In Review": "badge-danger",
  Done: "badge-success",
  Blocked: "badge-secondary",
};

const priorityClass = {
  Low: "badge-secondary",
  Medium: "badge-warning",
  High: "badge-danger",
};

const TaskItem = ({ task }) => {
  return (
    <>
      <div className="d-flex task-item">
        <div className="col-7 ">
          <div className="d-flex content-between align-items-center mr-2">
            <h3 className="title">{task.subject}</h3>
            <div className="font-10">
              <span className="mr-1">📅</span>Due: {task.due_date}
            </div>
          </div>
          <p className="description">{task.description}</p>
          <div className="d-flex content-between align-items-center mr-2 mt-1">
            <div className="assignee-card">
              <div className="avatar">{task.assigned_to?.charAt(0)}</div>
              <div className="assignee-info">
                <span className="label">Assigned To</span>
                <span className="name">{task.assigned_to}</span>
              </div>
            </div>
            <div className="assignee-card">
              <div className="avatar">{task.assigned_by?.charAt(0)}</div>
              <div className="assignee-info">
                <span className="label">Assigned By</span>
                <span className="name">{task.assigned_by}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="v-divider lg"></div>
        <div className="col-3 align-items-center text-center">
          <div className="task-meta-compact">
            <span className={`badge status ${statusClass[task.status]}`}>
              {task.status}
            </span>
            <span className={`badge priority ${priorityClass[task.priority]}`}>
              {task.priority}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default TaskItem;
