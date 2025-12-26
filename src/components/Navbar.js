// import { useAuth } from "../context/AuthContext";
// import { useTheme } from "../context/ThemeContext";

// const Navbar = () => {
//   const { logout } = useAuth();
//   const { theme, toggleTheme } = useTheme();

//   return (
//     <div className="navbar">
//       <span className="page-title">Dashboard</span>

//       <div style={{ display: "flex", gap: "10px" }}>
//         <button onClick={toggleTheme}>
//           {theme === "light" ? "🌙" : "☀️"}
//         </button>

//         <button className="logout-btn" onClick={logout}>
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="navbar">
      <span className="page-title">Dashboard</span>

      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
