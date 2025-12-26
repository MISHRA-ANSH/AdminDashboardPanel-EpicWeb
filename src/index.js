import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { UserProvider } from "./context/UserContext";
import { RoleProvider } from "./context/RoleContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <AuthProvider>
    <ThemeProvider>
      <UserProvider>
        <RoleProvider>

      <App />
         </RoleProvider>
      </UserProvider>
    </ThemeProvider>
  </AuthProvider>
);

