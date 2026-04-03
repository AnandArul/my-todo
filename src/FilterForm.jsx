import React, { useState } from "react";
import "./css/modal.css";
import "./App.css";

const initialFilter = {
  status: "",
  priority: "",
  assigned_to: "",
};

const FilterForm = ({ filter, setFilter, users }) => {
  const [localFilter, setLocalFilter] = useState(initialFilter);
  const handleFilter = (e) => {
    e.preventDefault();
    setFilter(localFilter);
  };

  const clearFilter = () => {
    setLocalFilter(initialFilter);
    setFilter({});
  };

  return (
    <>
      <div>
        <h4 className="my-1">Filter</h4>
        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            name="status"
            value={localFilter.status}
            onChange={(e) =>
              setLocalFilter({ ...localFilter, status: e.target.value })
            }
          >
            <option value="">All</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="In Review">In Review</option>
            <option value="Done">Done</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            value={localFilter.priority}
            onChange={(e) =>
              setLocalFilter({ ...localFilter, priority: e.target.value })
            }
          >
            <option value="">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="assigned_to">Assigned to</label>
          <select
            id="assigned_to"
            value={localFilter.assigned_to}
            onChange={(e) =>
              setLocalFilter({ ...localFilter, assigned_to: e.target.value })
            }
          >
            <option value="">All</option>
            {users.map((user, index) => (
              <option key={index} value={user}>
                {user}
              </option>
            ))}
          </select>
        </div>
        <div className="btn-group">
          <button onClick={clearFilter} className="btn-cancel">
            Reset
          </button>
          <button onClick={handleFilter} className="btn-primary px-2">
            Filter
          </button>
        </div>
      </div>
    </>
  );
};

export default FilterForm;
