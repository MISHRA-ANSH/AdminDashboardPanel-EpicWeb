import Layout from "../components/Layout";
import "./Dashboard.css";
import { useUsers } from "../context/UserContext";
import { useRoles } from "../context/RoleContext";

const Dashboard = () => {
  const { users } = useUsers();
  const { roles } = useRoles();

  // 🔹 REAL DATA CALCULATION
  const totalUsers = users.length;
  const activeUsers = users.filter(
    (user) => user.status === "active"
  ).length;
  const totalRoles = roles.length;

  return (
    <Layout>
      <h1>Welcome Admin 👋</h1>

      <div className="stats">
        <div className="card">
          <p>Total Users</p>
          <h2>{totalUsers}</h2>
        </div>

        <div className="card">
          <p>Active Users</p>
          <h2>{activeUsers}</h2>
        </div>

        <div className="card">
          <p>Roles</p>
          <h2>{totalRoles}</h2>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
