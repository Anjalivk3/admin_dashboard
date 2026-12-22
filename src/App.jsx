
import { useEffect, useState } from "react";

import Header from "./components/Header";
import StateCard from "./components/StateCard";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
import LoginPage from "./components/LoginPage";

import "./App.css";
import Footer from "./components/Footer";

// Initial sample data
const initialUsers = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    status: "Active"
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@gmail.com",
    status: "Inactive"
  },
  {
    id: 3,
    name: "Amit Patel",
    email: "amit@gmail.com",
    status: "Active"
  }
];

function App() {

  // Get saved users from localStorage
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");

    return savedUsers
      ? JSON.parse(savedUsers)
      : initialUsers;
  });

  // Store search input
  const [search, setSearch] = useState("");

  // Store selected status filter
  const [statusFilter, setStatusFilter] = useState("All");

  // Save users whenever the users state changes
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // Add a new user
  const addUser = (newUser) => {
    setUsers((prevUsers) => [...prevUsers, newUser]);
  };

  // Delete a user
  const deleteUser = (id) => {
    setUsers((prevUsers) =>
      prevUsers.filter((user) => user.id !== id)
    );
  };

  // Change user status
  const toggleStatus = (id) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === id
          ? {
              ...user,
              status: user.status === "Active" ? "Inactive" : "Active"
            }
          : user
      )
    );
  };

  // Search and filter users
  const filteredUsers = users.filter((user) => {

    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || user.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Calculate dashboard statistics
  const totalUsers = users.length;

  const activeUsers = users.filter(
    (user) => user.status === "Active"
  ).length;

  const inactiveUsers = users.filter(
    (user) => user.status === "Inactive"
  ).length;

  return (
    <div className="app">
      
      {/* Sidebar and Dashboard Layout */}
      <aside className="sidebar" aria-label="Main navigation">
        <div className="sidebar-brand">Workspace</div>

        <nav className="sidebar-nav">
          <a
            className="nav-link active"
            href="#dashboard"
            aria-current="page"
          >
            <span aria-hidden="true">▦</span> Dashboard
          </a>

          <a className="nav-link" href="#users">
            <span aria-hidden="true">♙</span> Users
          </a>
        </nav>
      </aside>

      <div className="app-main">

        <Header />
        {/* Login Page */}
      <LoginPage />

        <main className="dashboard" id="dashboard">

          <h2>Dashboard Overview</h2>

          {/* Summary cards */}
          <div className="stats-container">

            <StateCard
              title="Total Users"
              value={totalUsers}
            />

            <StateCard
              title="Active Users"
              value={activeUsers}
            />

            <StateCard
              title="Inactive Users"
              value={inactiveUsers}
            />

          </div>

          {/* Add user form */}
          <section className="section" id="users">

            <h2>Add New User</h2>

            <UserForm onAddUser={addUser} />

          </section>

          {/* Search and filter */}
          <section className="section">

            <div className="filter-container">

              <input
                type="text"
                placeholder="Search by name or email"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Users</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

            </div>

            <UserTable
              users={filteredUsers}
              onDeleteUser={deleteUser}
              onToggleStatus={toggleStatus}
            />

          </section>

        </main>

      </div>
      <Footer />

    </div>
  );
}

export default App;
