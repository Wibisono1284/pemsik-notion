import { useState } from "react";
import { users as userData } from "../data/users";

export default function UserManagement() {
  const [users, setUsers] = useState(userData);

  const handleRoleChange = (id, newRole) => {
    setUsers(prev =>
      prev.map(user =>
        user.id === id ? { ...user, role: newRole } : user
      )
    );
  };

  const handlePermissionChange = (id, permission) => {
    setUsers(prev =>
      prev.map(user => {
        if (user.id === id) {
          const hasPermission = user.permissions.includes(permission);
          return {
            ...user,
            permissions: hasPermission
              ? user.permissions.filter(p => p !== permission)
              : [...user.permissions, permission],
          };
        }
        return user;
      })
    );
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Manajemen User</h2>
      <table className="w-full border">
        <thead>
          <tr>
            <th className="border p-2">Username</th>
            <th className="border p-2">Role</th>
            <th className="border p-2">Permissions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} className="border">
              <td className="border p-2">{user.username}</td>
              <td className="border p-2">
                <select
                  value={user.role}
                  onChange={e => handleRoleChange(user.id, e.target.value)}
                  className="border rounded p-1"
                >
                  <option value="admin">Admin</option>
                  <option value="dosen">Dosen</option>
                  <option value="mahasiswa">Mahasiswa</option>
                </select>
              </td>
              <td className="border p-2">
                {["view_dashboard", "manage_users", "edit_matkul"].map(p => (
                  <label key={p} className="block">
                    <input
                      type="checkbox"
                      checked={user.permissions.includes(p)}
                      onChange={() => handlePermissionChange(user.id, p)}
                    />
                    <span className="ml-2">{p}</span>
                  </label>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
