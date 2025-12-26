import { useState } from "react";
import { useUsers } from "../context/UserContext";
import "./AddUserModal.css";

const AddUserModal = ({ close }) => {
  const { addUser } = useUsers();

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "user",
    status: "active",
    age: "",
    gender: "male",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (!form.name || !form.email || !form.age) {
      alert("All fields are required");
      return;
    }

    if (!form.email.includes("@")) {
      alert("Invalid email");
      return;
    }

    addUser(form);
    close();
  };

  return (
    <div className="adduser-backdrop">
      <div className="adduser-modal">
        <h3 className="adduser-title">Add User</h3>

        <div className="adduser-form">
          <input
            className="full"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            className="full"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="age"
            type="number"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
          />

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="editor">Editor</option>
            <option value="user">User</option>
          </select>

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div className="adduser-actions">
          <button className="adduser-primary" onClick={handleAdd}>
            Add
          </button>

          <button className="adduser-secondary" onClick={close}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddUserModal;
