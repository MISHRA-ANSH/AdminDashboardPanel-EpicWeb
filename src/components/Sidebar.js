import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="logo">AdminPanel</h2>

      <nav>
        <NavLink to="/dashboard" className="nav-link">
          Dashboard
        </NavLink>
        <NavLink to="/users" className="nav-link">
          Users
        </NavLink>
        <NavLink to="/roles" className="nav-link">
          Roles
        </NavLink>
        <NavLink to="/settings" className="nav-link">
          Settings
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
