// import { useState } from "react";
// import { useRoles } from "../context/RoleContext";
// import "./RoleModal.css";

// const RoleModal = ({ role, close }) => {
//   const { addRole, updateRole } = useRoles();

//   const [form, setForm] = useState(
//     role || {
//       name: "",
//       permissions: {
//         read: false,
//         write: false,
//         delete: false,
//       },
//     }
//   );

//   const togglePermission = (key) => {
//     setForm({
//       ...form,
//       permissions: {
//         ...form.permissions,
//         [key]: !form.permissions[key],
//       },
//     });
//   };

//   // 🔹 save role
//   const handleSave = () => {
//     if (!form.name.trim()) {
//       alert("Role name is required");
//       return;
//     }

//     if (role) {
//       updateRole(form);
//     } else {
//       addRole(form);
//     }

//     close();
//   };

//   return (
//     <div className="modal-backdrop">
//       <div className="role-modal">
//         <h3 className="modal-title">
//           {role ? "Edit Role" : "Add Role"}
//         </h3>

//         {/* Role Name */}
//         <div className="form-group">
//           <label>Role Name</label>
//           <input
//             type="text"
//             placeholder="Enter role name"
//             value={form.name}
//             onChange={(e) =>
//               setForm({ ...form, name: e.target.value })
//             }
//           />
//         </div>

//         {/* Permissions */}
//         <div className="permissions">
//           <label className="permission-item">
//             <input
//               type="checkbox"
//               checked={form.permissions.read}
//               onChange={() => togglePermission("read")}
//             />
//             <span>Read</span>
//           </label>

//           <label className="permission-item">
//             <input
//               type="checkbox"
//               checked={form.permissions.write}
//               onChange={() => togglePermission("write")}
//             />
//             <span>Write</span>
//           </label>

//           <label className="permission-item">
//             <input
//               type="checkbox"
//               checked={form.permissions.delete}
//               onChange={() => togglePermission("delete")}
//             />
//             <span>Delete</span>
//           </label>
//         </div>

//         {/* Actions */}
//         <div className="modal-actions">
//           <button className="btn-primary" onClick={handleSave}>
//             Save
//           </button>

//           <button className="btn-secondary" onClick={close}>
//             Cancel
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RoleModal;




import { useState } from "react";
import { useRoles } from "../context/RoleContext";
import "./RoleModal.css";

const RoleModal = ({ role, close }) => {
  const { addRole, updateRole } = useRoles();

  const [form, setForm] = useState(
    role || {
      name: "",
      permissions: {
        read: false,
        write: false,
        delete: false,
      },
    }
  );

  const togglePermission = (key) => {
    setForm({
      ...form,
      permissions: {
        ...form.permissions,
        [key]: !form.permissions[key],
      },
    });
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      alert("Role name is required");
      return;
    }

    if (role) {
      updateRole(form);
    } else {
      addRole(form);
    }

    close();
  };

  return (
    <div className="role-backdrop">
      <div className="role-modal">
        <h3 className="modal-title">
          {role ? "Edit Role" : "Add Role"}
        </h3>

        {/* Role Name */}
        <div className="form-group">
          <label>Role Name</label>
          <input
            type="text"
            placeholder="Enter role name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
        </div>

        {/* Permissions */}
        <div className="permissions">
          <label className="permission-item">
            <input
              type="checkbox"
              checked={form.permissions.read}
              onChange={() => togglePermission("read")}
            />
            <span>Read</span>
          </label>

          <label className="permission-item">
            <input
              type="checkbox"
              checked={form.permissions.write}
              onChange={() => togglePermission("write")}
            />
            <span>Write</span>
          </label>

          <label className="permission-item">
            <input
              type="checkbox"
              checked={form.permissions.delete}
              onChange={() => togglePermission("delete")}
            />
            <span>Delete</span>
          </label>
        </div>

        {/* Actions */}
        <div className="modal-actions">
          <button className="btn-primary" onClick={handleSave}>
            Save
          </button>

          <button className="btn-secondary" onClick={close}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleModal;

