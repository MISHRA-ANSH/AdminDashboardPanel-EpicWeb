import { createContext, useContext, useEffect, useState } from "react";

const RoleContext = createContext();
const STORAGE_KEY = "admin_roles";

const DEFAULT_ROLES = [
  {
    id: 1,
    name: "Admin",
    permissions: { read: true, write: true, delete: true },
  },
  {
    id: 2,
    name: "Manager",
    permissions: { read: true, write: true, delete: false },
  },
  {
    id: 3,
    name: "User",
    permissions: { read: true, write: false, delete: false },
  },
];

export const RoleProvider = ({ children }) => {
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setRoles(JSON.parse(stored));
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ROLES));
      setRoles(DEFAULT_ROLES);
    }
  }, []);

  useEffect(() => {
    if (roles.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(roles));
    }
  }, [roles]);

  const addRole = (role) => {
    setRoles((prev) => [...prev, { ...role, id: Date.now() }]);
  };

  const updateRole = (updated) => {
    setRoles((prev) =>
      prev.map((r) => (r.id === updated.id ? updated : r))
    );
  };

  const deleteRole = (id) => {
    setRoles((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <RoleContext.Provider
      value={{ roles, addRole, updateRole, deleteRole }}
    >
      {children}
    </RoleContext.Provider>
  );
};

export const useRoles = () => useContext(RoleContext);
