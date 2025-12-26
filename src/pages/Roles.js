import { useState } from "react";
import Layout from "../components/Layout";
import { useRoles } from "../context/RoleContext";
import RoleModal from "../components/RoleModal";

const Roles = () => {
  const { roles, deleteRole } = useRoles();
  const [open, setOpen] = useState(false);
  const [editRole, setEditRole] = useState(null);

  return (
    <Layout>
      <h1>Roles & Permissions</h1>

      <button onClick={() => setOpen(true)}>+ Add Role</button>

      <table style={{ marginTop: 20, width: "100%" }}>
        <thead>
          <tr>
            <th>Role</th>
            <th>Read</th>
            <th>Write</th>
            <th>Delete</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {roles.map((role) => (
            <tr key={role.id}>
              <td>{role.name}</td>
              <td>{role.permissions.read ? "✔️" : "❌"}</td>
              <td>{role.permissions.write ? "✔️" : "❌"}</td>
              <td>{role.permissions.delete ? "✔️" : "❌"}</td>
              <td>
                <button onClick={() => {
                  setEditRole(role);
                  setOpen(true);
                }}>
                  Edit
                </button>

                <button
                  onClick={() => deleteRole(role.id)}
                  style={{ marginLeft: 8, color: "red" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {open && (
        <RoleModal
          role={editRole}
          close={() => {
            setOpen(false);
            setEditRole(null);
          }}
        />
      )}
    </Layout>
  );
};

export default Roles;
