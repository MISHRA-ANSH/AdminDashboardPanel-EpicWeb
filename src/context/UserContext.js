import { createContext, useContext, useEffect, useState } from "react";
import { usersData } from "../utils/mockUsers";

const UserContext = createContext();

const STORAGE_KEY = "admin_users";

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  // 🔹 INITIAL LOAD
  useEffect(() => {
    const storedUsers = localStorage.getItem(STORAGE_KEY);

    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(usersData));
      setUsers(usersData);
    }
  }, []);

  // 🔹 SYNC TO LOCALSTORAGE
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    }
  }, [users]);

  // 🔹 HELPERS
  const getUserById = (id) =>
    users.find((u) => u.id === Number(id));

  const addUser = (user) => {
    setUsers((prev) => [
      ...prev,
      { ...user, id: Date.now() },
    ]);
  };

  const updateUser = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === updatedUser.id ? updatedUser : u
      )
    );
  };

  const deleteUser = (id) => {
    setUsers((prev) =>
      prev.filter((u) => u.id !== id)
    );
  };

  return (
    <UserContext.Provider
      value={{
        users,
        getUserById,
        addUser,
        updateUser,
        deleteUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => useContext(UserContext);
