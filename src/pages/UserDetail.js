import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useUsers } from "../context/UserContext";
import { useState } from "react";
import EditUserModal from "../components/EditUserModal";

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // ✅ NEW
  const { getUserById } = useUsers();
  const user = getUserById(id);

  const [open, setOpen] = useState(false);

  if (!user) return <Layout>User not found</Layout>;

  return (
    <Layout>
      {/* ✅ BACK BUTTON */}
      <button
        onClick={() => navigate("/users")}
        style={{
          marginBottom: "16px",
          background: "transparent",
          border: "none",
          color: "#4f46e5",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        ← Back to Users
      </button>

      <h1>User Detail</h1>

      <div className="card" style={{ marginTop: 20 }}>
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Role:</b> {user.role}</p>
        <p><b>Status:</b> {user.status}</p>
        <p><b>Age:</b> {user.age}</p>
        <p><b>Gender:</b> {user.gender}</p>

        <button style={{ marginTop: 16 }} onClick={() => setOpen(true)}>
          Edit User
        </button>
      </div>

      {open && (
        <EditUserModal user={user} close={() => setOpen(false)} />
      )}
    </Layout>
  );
};

export default UserDetail;
