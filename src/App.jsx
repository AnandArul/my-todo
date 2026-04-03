import { useState } from "react";
import "./App.css";

import Modal from "./Modal";
import FilterForm from "./FilterForm";
import TaskItem from "./components/TaskItem";

const initialTasks = [
  {
    id: 1,
    subject: "Q2 Financial Report",
    description: "Prepare consolidated P&L and balance sheet for Q2.",
    due_date: "2026-04-10",
    assigned_to: "Priya Sharma",
    assigned_by: "Rajesh Kumar",
    status: "In Progress",
    priority: "High",
  },
  {
    id: 2,
    subject: "Redesign Onboarding Flow",
    description:
      "Revamp the user onboarding UX based on latest usability tests.",
    due_date: "2026-04-18",
    assigned_to: "Anika Patel",
    assigned_by: "Sonal Mehta",
    status: "In Progress",
    priority: "High",
  },
  {
    id: 3,
    subject: "API Rate Limiting",
    description: "Implement rate limiting on all public API endpoints.",
    due_date: "2026-04-05",
    assigned_to: "Dev Narayan",
    assigned_by: "Keerthi Rajan",
    status: "Done",
    priority: "High",
  },
  {
    id: 4,
    subject: "Vendor Contract Renewal",
    description: "Review and renew SaaS vendor contracts expiring in May.",
    due_date: "2026-04-25",
    assigned_to: "Lakshmi Iyer",
    assigned_by: "Rajesh Kumar",
    status: "To Do",
    priority: "Medium",
  },
  {
    id: 5,
    subject: "Mobile App Bug Fixes",
    description: "Resolve 14 outstanding bugs reported from the iOS beta.",
    due_date: "2026-04-08",
    assigned_to: "Dev Narayan",
    assigned_by: "Sonal Mehta",
    status: "In Progress",
    priority: "High",
  },
  // {
  //   id: 6,
  //   subject: "Marketing Campaign Brief",
  //   description: "Draft the brief for the summer product launch campaign.",
  //   due_date: "2026-04-20",
  //   assigned_to: "Riya Desai",
  //   assigned_by: "Arjun Nair",
  //   status: "To Do",
  //   priority: "Medium",
  // },
  // {
  //   id: 7,
  //   subject: "Database Indexing Audit",
  //   description: "Audit slow queries and add missing indexes in production DB.",
  //   due_date: "2026-04-12",
  //   assigned_to: "Keerthi Rajan",
  //   assigned_by: "Dev Narayan",
  //   status: "In Review",
  //   priority: "High",
  // },
  // {
  //   id: 8,
  //   subject: "Employee Handbook Update",
  //   description: "Update policies for remote work, leave, and conduct.",
  //   due_date: "2026-05-01",
  //   assigned_to: "Meena Sundaram",
  //   assigned_by: "Rajesh Kumar",
  //   status: "To Do",
  //   priority: "Low",
  // },
  // {
  //   id: 9,
  //   subject: "Social Media Calendar",
  //   description: "Create content calendar for April and May across platforms.",
  //   due_date: "2026-04-03",
  //   assigned_to: "Riya Desai",
  //   assigned_by: "Arjun Nair",
  //   status: "Done",
  //   priority: "Medium",
  // },
  // {
  //   id: 10,
  //   subject: "CI/CD Pipeline Setup",
  //   description: "Configure GitHub Actions for automated deploy to staging.",
  //   due_date: "2026-04-14",
  //   assigned_to: "Vikram Bose",
  //   assigned_by: "Keerthi Rajan",
  //   status: "In Progress",
  //   priority: "High",
  // },
  // {
  //   id: 11,
  //   subject: "Customer Churn Analysis",
  //   description: "Analyse last 6 months of churn data and present findings.",
  //   due_date: "2026-04-22",
  //   assigned_to: "Priya Sharma",
  //   assigned_by: "Arjun Nair",
  //   status: "To Do",
  //   priority: "Medium",
  // },
  // {
  //   id: 12,
  //   subject: "Legal Compliance Review",
  //   description: "Ensure product features comply with DPDP Act 2023.",
  //   due_date: "2026-04-30",
  //   assigned_to: "Lakshmi Iyer",
  //   assigned_by: "Rajesh Kumar",
  //   status: "Blocked",
  //   priority: "High",
  // },
  // {
  //   id: 13,
  //   subject: "Office Equipment Inventory",
  //   description: "Conduct full inventory of IT and office assets.",
  //   due_date: "2026-05-05",
  //   assigned_to: "Meena Sundaram",
  //   assigned_by: "Rajesh Kumar",
  //   status: "To Do",
  //   priority: "Low",
  // },
  // {
  //   id: 14,
  //   subject: "Investor Deck Refresh",
  //   description: "Update the pitch deck with Q1 metrics and new roadmap.",
  //   due_date: "2026-04-16",
  //   assigned_to: "Anika Patel",
  //   assigned_by: "Arjun Nair",
  //   status: "In Review",
  //   priority: "High",
  // },
  // {
  //   id: 15,
  //   subject: "Localization – Tamil & Telugu",
  //   description: "Add Tamil and Telugu language support to the web app.",
  //   due_date: "2026-05-10",
  //   assigned_to: "Vikram Bose",
  //   assigned_by: "Sonal Mehta",
  //   status: "To Do",
  //   priority: "Medium",
  // },
  // {
  //   id: 16,
  //   subject: "Payment Gateway Integration",
  //   description: "Integrate Razorpay as secondary payment provider.",
  //   due_date: "2026-04-28",
  //   assigned_to: "Dev Narayan",
  //   assigned_by: "Keerthi Rajan",
  //   status: "To Do",
  //   priority: "High",
  // },
  // {
  //   id: 17,
  //   subject: "Weekly Newsletter",
  //   description: "Write and schedule the product newsletter for subscribers.",
  //   due_date: "2026-04-04",
  //   assigned_to: "Riya Desai",
  //   assigned_by: "Sonal Mehta",
  //   status: "Done",
  //   priority: "Low",
  // },
  // {
  //   id: 18,
  //   subject: "Load Testing",
  //   description: "Run Locust load tests and identify performance bottlenecks.",
  //   due_date: "2026-04-19",
  //   assigned_to: "Vikram Bose",
  //   assigned_by: "Keerthi Rajan",
  //   status: "In Progress",
  //   priority: "Medium",
  // },
  // {
  //   id: 19,
  //   subject: "Refund Policy Revision",
  //   description: "Draft updated refund policy aligned with RBI guidelines.",
  //   due_date: "2026-04-26",
  //   assigned_to: "Lakshmi Iyer",
  //   assigned_by: "Arjun Nair",
  //   status: "To Do",
  //   priority: "Medium",
  // },
  // {
  //   id: 20,
  //   subject: "Data Backup Verification",
  //   description: "Verify automated backups are running and restorable.",
  //   due_date: "2026-04-07",
  //   assigned_to: "Keerthi Rajan",
  //   assigned_by: "Dev Narayan",
  //   status: "Done",
  //   priority: "High",
  // },
  // {
  //   id: 21,
  //   subject: "New Hire Onboarding – May Batch",
  //   description: "Prepare onboarding materials for 5 new joiners.",
  //   due_date: "2026-05-02",
  //   assigned_to: "Meena Sundaram",
  //   assigned_by: "Rajesh Kumar",
  //   status: "To Do",
  //   priority: "Medium",
  // },
  // {
  //   id: 22,
  //   subject: "Feature Flag Cleanup",
  //   description: "Remove stale feature flags from codebase.",
  //   due_date: "2026-04-11",
  //   assigned_to: "Vikram Bose",
  //   assigned_by: "Dev Narayan",
  //   status: "In Review",
  //   priority: "Low",
  // },
  // {
  //   id: 23,
  //   subject: "SEO Audit",
  //   description: "Run technical SEO audit and fix critical issues.",
  //   due_date: "2026-04-24",
  //   assigned_to: "Riya Desai",
  //   assigned_by: "Sonal Mehta",
  //   status: "Blocked",
  //   priority: "Medium",
  // },
  // {
  //   id: 24,
  //   subject: "Annual Budget Planning",
  //   description: "Compile departmental budget requests for FY 2026-27.",
  //   due_date: "2026-04-29",
  //   assigned_to: "Priya Sharma",
  //   assigned_by: "Rajesh Kumar",
  //   status: "In Progress",
  //   priority: "High",
  // },
  // {
  //   id: 25,
  //   subject: "Accessibility Improvements",
  //   description: "Fix WCAG 2.1 AA violations across the dashboard.",
  //   due_date: "2026-05-08",
  //   assigned_to: "Anika Patel",
  //   assigned_by: "Keerthi Rajan",
  //   status: "To Do",
  //   priority: "Medium",
  // },
];

const initialForm = {
  subject: "",
  description: "",
  due_date: "",
  assigned_to: "",
  status: "",
  priority: "",
  assigned_by: "",
};

function App() {
  const users = [
    "Arul Kumar",
    "Meena Sundaram",
    "Vikram Bose",
    "Priya Sharma",
    "Dev Narayan",
    "Anika Patel",
    "Riya Desai",
    "Lakshmi Iyer",
    "Keerthi Rajan",
  ];

  const [tasks, setTasks] = useState(initialTasks);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(initialForm);

  const [filterTasks, setFilterTasks] = useState({});

  const filteredTasks = tasks.filter((task) => {
    return (
      (!filterTasks.status || task.status === filterTasks.status) &&
      (!filterTasks.priority || task.priority === filterTasks.priority) &&
      (!filterTasks.assigned_to || task.assigned_to === filterTasks.assigned_to)
    );
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const index = Math.floor(Math.random() * users.length);
    const selectedUser = users[index];

    const updatedFormData = { ...formData, assigned_by: selectedUser };

    setTasks([...tasks, { id: tasks.length + 1, ...updatedFormData }]);
    setFormData(initialForm);
    setIsOpen(false);
    alert("Task added successfully!");
  };

  return (
    <>
      <section id="center">
        <div className="header">
          <h2>My Todo App</h2>
        </div>
        <div className="container">
          <div className="d-flex content-between align-items-center">
            <h3 className="title m-2">Welcome Arul!</h3>
            <div className="mx-2">
              <span
                className="font-12 add-task"
                onClick={() => setIsOpen(true)}
              >
                Add Task
              </span>
            </div>
          </div>
          <div className="d-flex gap-2">
            <div className="col-3 filter-form">
              <h4 className="title mt-1 mb-2">
                <FilterForm
                  filter={filterTasks}
                  setFilter={setFilterTasks}
                  users={users}
                />
              </h4>
            </div>
            <div className="col-7">
              {filteredTasks.length === 0 ? (
                <p className="no-data text-muted">
                  No tasks found for the selected filters.
                </p>
              ) : (
                <div className="task-list">
                  {filteredTasks.map((task, index) => (
                    <TaskItem key={index} task={task} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
          <h2>Add Task</h2>
          <div>
            <div className="form-group">
              <label>Subject:</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
              />
            </div>
            <div className="form-group">
              <label>Description:</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              ></textarea>
            </div>
            <div className="form-group">
              <label>Due Date:</label>
              <input
                type="date"
                name="due_date"
                value={formData.due_date}
                onChange={(e) =>
                  setFormData({ ...formData, due_date: e.target.value })
                }
              />
            </div>
            <div className="form-group">
              <label>Assigned To:</label>
              <select
                name="assigned_to"
                value={formData.assigned_to}
                onChange={(e) =>
                  setFormData({ ...formData, assigned_to: e.target.value })
                }
              >
                <option value="">Select an option</option>
                {users.map((user, index) => (
                  <option key={index} value={user}>
                    {user}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Status:</label>
              <select
                name="status"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option value="">Select an option</option>
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="In Review">In Review</option>
                <option value="Blocked">Blocked</option>
              </select>
            </div>
            <div className="form-group">
              <label>Priority:</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={(e) =>
                  setFormData({ ...formData, priority: e.target.value })
                }
              >
                <option value="">Select an option</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div className="btn-group">
              <button
                onClick={() => setIsOpen(false)}
                className="btn-cancel px-2"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="btn-primary px-2"
                type="submit"
              >
                Add Task
              </button>
            </div>
          </div>
        </Modal>
      </section>
    </>
  );
}

export default App;
