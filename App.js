import React, { useState, useEffect } from "react";
    // Simple React Dashboard App
    // To run: create a new React app and replace App.js with this code
    
const App = () => {
      
const Card = ({ title, count }) => (
  <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", flex: 1, textAlign: "center", boxShadow: "0 2px 4px #ddd" }}>
    <h3>{title}</h3>
    <h2>{count}</h2>
  </div>
);
const dummyUsers = [
  { id: 1, name: "Tamil", email: "tamil@gmail.com" },
  { id: 2, name: "tamil", email: "tamil@gmail.com" }
];
const modalStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalContentStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "8px",
  width: "300px",
};
 const [users, setUsers] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "" });

  useEffect(() => {
    const stored = localStorage.getItem("users");
    if (stored) setUsers(JSON.parse(stored));
    else setUsers(dummyUsers);
  }, []);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const openAddModal = () => {
    setFormData({ name: "", email: "" });
    setEditingUser(null);
    setModalOpen(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email });
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUser) {
      setUsers(users.map((u) => (u.id === editingUser.id ? { ...u, ...formData } : u)));
    } else {
      setUsers([...users, { id: Date.now(), ...formData }]);
    }
    setModalOpen(false);
  };
  return (
    <>
      <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <div style={{ width: "220px", background: "#222", color: "#fff", padding: "20px" }}>
        <h3>Dashboard</h3>
        <p>Users</p>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, background: "#f5f5f5" }}>
        {/* Navbar */}
        <div style={{ background: "#fff", padding: "10px 20px", boxShadow: "0 2px 4px #ddd" }}>
          <h2>Admin Panel</h2>
        </div>

        {/* Cards */}
        <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
          <Card title="Users" count={users.length} />
          <Card title="Products" count={20} />
          <Card title="Orders" count={50} />
        </div>

        {/* Table */}
        <div style={{ padding: "20px" }}>
          <button onClick={openAddModal} style={{ marginBottom: "10px" }}>+ Add User</button>
          <table border="1" width="100%" cellPadding="10">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <button onClick={() => openEditModal(user)}>Edit</button>
                    <button onClick={() => handleDelete(user.id)} style={{ marginLeft: "8px" }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {modalOpen && (
          <div style={modalStyle}>
            <div style={modalContentStyle}>
              <h3>{editingUser ? "Edit User" : "Add User"}</h3>
              <form onSubmit={handleSubmit}>
                <input
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <br /><br />
                <input
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                <br /><br />
                <button type="submit">Save</button>
                <button onClick={() => setModalOpen(false)} style={{ marginLeft: "10px" }}>Cancel</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  )
}

export default App