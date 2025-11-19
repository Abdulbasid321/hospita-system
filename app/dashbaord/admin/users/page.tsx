// "use client";
// import { useEffect, useState } from "react";
// import { useAuth } from "../../../hooks/useAuth";
// import { getJSON, postJSON } from "../../../lib/api";

// export default function ManageUsers() {
//   const { user, loading } = useAuth();
//   const [users, setUsers] = useState<any[]>([]);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [form, setForm] = useState({ name: "", email: "", password: "", role: "patient" });
//   const [error, setError] = useState<string | null>(null);
//   const [submitting, setSubmitting] = useState(false);

//   useEffect(() => {
//     if (!loading) fetchUsers();
//   }, [loading]);

//   async function fetchUsers() {
//     try {
//       const data = await getJSON("/api/users"); // backend endpoint
//       setUsers(data.users);
//     } catch (err) {
//       console.error(err);
//     }
//   }

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setError(null);
//     try {
//       const data = await postJSON("/api/users", form); // backend endpoint
//       setUsers(prev => [...prev, data.user]);
//       setModalOpen(false);
//       setForm({ name: "", email: "", password: "", role: "patient" });
//     } catch (err: any) {
//       setError(err.message || "Failed to create user");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (loading) return <div className="text-center mt-10">Loading...</div>;

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h2 className="text-2xl font-semibold mb-4">Manage Users</h2>

//       <button
//         onClick={() => setModalOpen(true)}
//         className="mb-4 px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
//       >
//         Add User
//       </button>

//       {/* Users Table */}
//       <div className="overflow-x-auto bg-white rounded-xl shadow-md">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-6 py-3 text-left font-semibold">ID</th>
//               <th className="px-6 py-3 text-left font-semibold">Name</th>
//               <th className="px-6 py-3 text-left font-semibold">Email</th>
//               <th className="px-6 py-3 text-left font-semibold">Role</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {users.map((u) => (
//               <tr key={u.id} className="hover:bg-gray-50">
//                 <td className="px-6 py-3">{u.id}</td>
//                 <td className="px-6 py-3">{u.name}</td>
//                 <td className="px-6 py-3">{u.email}</td>
//                 <td className="px-6 py-3">{u.role}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Modal Form */}
//       {modalOpen && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg">
//             <h3 className="text-xl font-bold mb-4">Add New User</h3>
//             <form onSubmit={handleSubmit} className="grid gap-3">
//               <input
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 placeholder="Full Name"
//                 required
//                 className="border border-gray-200 rounded-lg px-3 py-2"
//               />
//               <input
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 type="email"
//                 placeholder="Email"
//                 required
//                 className="border border-gray-200 rounded-lg px-3 py-2"
//               />
//               <input
//                 name="password"
//                 value={form.password}
//                 onChange={handleChange}
//                 type="password"
//                 placeholder="Password"
//                 required
//                 className="border border-gray-200 rounded-lg px-3 py-2"
//               />
//               <select
//                 name="role"
//                 value={form.role}
//                 onChange={handleChange}
//                 className="border border-gray-200 rounded-lg px-3 py-2"
//               >
//                 <option value="patient">Patient</option>
//                 <option value="doctor">Doctor</option>
//                 <option value="admin">Admin</option>
//               </select>
//               {error && <p className="text-red-600">{error}</p>}
//               <div className="flex justify-end gap-2 mt-2">
//                 <button
//                   type="button"
//                   onClick={() => setModalOpen(false)}
//                   className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
//                 >
//                   {submitting ? "Adding..." : "Add User"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: string;
}

const LOCAL_STORAGE_KEY = "users";

export default function ManageUsers() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "patient" });
  const [submitting, setSubmitting] = useState(false);

  // Load users from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) setUsers(JSON.parse(stored));
  }, []);

  // Save users to localStorage whenever users state changes
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const newUser: User = {
      _id: Date.now().toString(),
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role,
    };

    setUsers(prev => [...prev, newUser]);

    setForm({ name: "", email: "", password: "", role: "patient" });
    setModalOpen(false);
    setSubmitting(false);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    setUsers(prev => prev.filter(u => u._id !== id));
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <button
        onClick={() => router.back()}
        className="mb-4 px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800 transition"
      >
        ← Back
      </button>

      <h2 className="text-2xl font-semibold mb-4">Manage Users</h2>

      <button
        onClick={() => setModalOpen(true)}
        className="mb-4 px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
      >
        Add User
      </button>

      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        {users.length === 0 ? (
          <p className="p-6 text-center text-gray-500">No users yet. Add one using the button above.</p>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left font-semibold">ID</th>
                <th className="px-6 py-3 text-left font-semibold">Name</th>
                <th className="px-6 py-3 text-left font-semibold">Email</th>
                <th className="px-6 py-3 text-left font-semibold">Role</th>
                <th className="px-6 py-3 text-left font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map(u => (
                <tr key={u._id} className="hover:bg-gray-50">
                  <td className="px-6 py-3">{u._id}</td>
                  <td className="px-6 py-3">{u.name}</td>
                  <td className="px-6 py-3">{u.email}</td>
                  <td className="px-6 py-3 capitalize">{u.role}</td>
                  <td className="px-6 py-3">
                    <button
                      className="text-red-600 hover:underline"
                      onClick={() => handleDelete(u._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg animate-fadeIn">
            <h3 className="text-xl font-bold mb-4">Add New User</h3>
            <form onSubmit={handleSubmit} className="grid gap-3">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                required
                className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="Email"
                required
                className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                type="password"
                placeholder="Password"
                required
                className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="admin">Admin</option>
              </select>

              <div className="flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    setForm({ name: "", email: "", password: "", role: "patient" });
                  }}
                  className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
                >
                  {submitting ? "Adding..." : "Add User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
