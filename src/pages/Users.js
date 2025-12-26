// import { useState } from "react";
// import Layout from "../components/Layout";
// import { usersData } from "../utils/mockUsers";
// import "./Users.css";
// import { Link } from "react-router-dom";
// import { useUsers } from "../context/UserContext";


// const Users = () => {
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");

//   const filteredUsers = usersData.filter((user) => {
//     const matchSearch =
//       user.name.toLowerCase().includes(search.toLowerCase()) ||
//       user.email.toLowerCase().includes(search.toLowerCase());

//     const matchStatus =
//       statusFilter === "all" || user.status === statusFilter;

//     return matchSearch && matchStatus;
//   });

//   return (
//     <Layout>
//       <h1>Users</h1>

//       {/* Filters */}
//       <div className="users-controls">
//         <input
//           type="text"
//           placeholder="Search by name or email"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <select
//           value={statusFilter}
//           onChange={(e) => setStatusFilter(e.target.value)}
//         >
//           <option value="all">All</option>
//           <option value="active">Active</option>
//           <option value="inactive">Inactive</option>
//         </select>
//       </div>

//       {/* Table */}
//       <div className="table-wrapper">
//         <table>
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Role</th>
//               <th>Status</th>
//               <th>Age</th>
//               <th>Gender</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredUsers.length === 0 ? (
//               <tr>
//                 <td colSpan="6" className="empty">
//                   No users found
//                 </td>
//               </tr>
//             ) : (
//               filteredUsers.map((user) => (
//                 <tr key={user.id}>
//                   <td>{user.name}</td>
//                   <td>{user.email}</td>
//                   <td className="role">{user.role}</td>
//                   <td>
//                     <span className={`status ${user.status}`}>
//                       {user.status}
//                     </span>
//                   </td>
//                   <td>{user.age}</td>
//                   <td>{user.gender}</td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </Layout>
//   );
// };

// export default Users;




// import { useState } from "react";
// import Layout from "../components/Layout";
// import "./Users.css";
// import { Link } from "react-router-dom";
// import { useUsers } from "../context/UserContext";


// const Users = () => {
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");

//   // ✅ Context se users
//   const { users } = useUsers();

//   const filteredUsers = users.filter((user) => {
//     const matchSearch =
//       user.name.toLowerCase().includes(search.toLowerCase()) ||
//       user.email.toLowerCase().includes(search.toLowerCase());

//     const matchStatus =
//       statusFilter === "all" || user.status === statusFilter;

//     return matchSearch && matchStatus;
//   });

//   return (
//     <Layout>
//       <h1>Users</h1>

//       {/* Filters */}
//       <div className="users-controls">
//         <input
//           type="text"
//           placeholder="Search by name or email"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <select
//           value={statusFilter}
//           onChange={(e) => setStatusFilter(e.target.value)}
//         >
//           <option value="all">All</option>
//           <option value="active">Active</option>
//           <option value="inactive">Inactive</option>
//         </select>
//       </div>

//       {/* Table */}
//       <div className="table-wrapper">
//         <table>
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Role</th>
//               <th>Status</th>
//               <th>Age</th>
//               <th>Gender</th>
//               <th>Action</th> {/* ✅ NEW */}
//             </tr>
//           </thead>

//           <tbody>
//             {filteredUsers.length === 0 ? (
//               <tr>
//                 <td colSpan="7" className="empty">
//                   No users found
//                 </td>
//               </tr>
//             ) : (
//               filteredUsers.map((user) => (
//                 <tr key={user.id}>
//                   <td>{user.name}</td>
//                   <td>{user.email}</td>
//                   <td className="role">{user.role}</td>
//                   <td>
//                     <span className={`status ${user.status}`}>
//                       {user.status}
//                     </span>
//                   </td>
//                   <td>{user.age}</td>
//                   <td>{user.gender}</td>

//                   {/* ✅ VIEW BUTTON */}
//                   <td>
//                     <Link to={`/users/${user.id}`} className="view-btn">
//                       View
//                     </Link>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </Layout>
//   );
// };

// export default Users;


import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import "./Users.css";
import { Link } from "react-router-dom";
import { useUsers } from "../context/UserContext";
import AddUserModal from "../components/AddUserModal";

const Users = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [openAdd, setOpenAdd] = useState(false);
  const [loading, setLoading] = useState(true);

  const { users, deleteUser } = useUsers();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const filteredUsers = users.filter((user) => {
    const matchSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "all" ||
      user.status?.toLowerCase() === statusFilter;

    return matchSearch && matchStatus;
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      deleteUser(id);
    }
  };

  return (
    <Layout>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1 style={{ margin: 0 }}>Users</h1>

        <button
          onClick={() => setOpenAdd(true)}
          style={{
            padding: "10px 16px",
            background: "#4f46e5",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          + Add User
        </button>
      </div>

      <div className="users-controls">
        <input
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value.toLowerCase())
          }
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  {Array.from({ length: 7 }).map((_, j) => (
                    <td key={j} className="skeleton-cell">
                      <div className="skeleton-row"></div>
                    </td>
                  ))}
                </tr>
              ))
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="7" className="empty">
                  No users found
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td className="role">{user.role}</td>
                  <td>
                    <span className={`status ${user.status}`}>
                      {user.status}
                    </span>
                  </td>
                  <td>{user.age}</td>
                  <td>{user.gender}</td>

                  <td>
                    <Link to={`/users/${user.id}`} className="view-btn">
                      View
                    </Link>

                    <button
                      onClick={() => handleDelete(user.id)}
                      style={{
                        marginLeft: "8px",
                        background: "transparent",
                        border: "none",
                        color: "#c14d4dff",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {openAdd && <AddUserModal close={() => setOpenAdd(false)} />}
    </Layout>
  );
};

export default Users;
