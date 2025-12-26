import Layout from "../components/Layout";
import { useTheme } from "../context/ThemeContext";

const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Layout>
      <h1>Settings</h1>

      <div style={{ marginTop: "20px" }}>
        <p>Theme</p>
        <button onClick={toggleTheme}>
          Switch to {theme === "light" ? "Dark" : "Light"}
        </button>
      </div>
    </Layout>
  );
};

export default Settings;
