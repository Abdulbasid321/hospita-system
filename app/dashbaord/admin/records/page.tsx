// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "../../../hooks/useAuth";
// import { ClipboardList, Plus } from "lucide-react";

// export default function RecordsPage() {
//   const router = useRouter();
//   const { user, loading } = useAuth();

//   const [records, setRecords] = useState([
//     { id: 1, patient: "John Doe", doctor: "Dr. Smith", date: "2025-10-20", description: "Regular Checkup" },
//     { id: 2, patient: "Jane Doe", doctor: "Dr. Emma", date: "2025-10-21", description: "Blood Test" },
//     { id: 3, patient: "Bob Johnson", doctor: "Dr. Smith", date: "2025-10-22", description: "X-Ray" },
//   ]);

//   useEffect(() => {
//     if (!loading) {
//       if (!user) return router.push("/login");
//       if (user.role !== "admin") return router.push("/unauthorized");
//     }
//   }, [user, loading]);

//   if (loading) return <div className="text-center mt-10">Loading...</div>;

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
//         <ClipboardList size={28} /> Records
//       </h1>

//       <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-purple-700">
//         <Plus size={16} /> Add Record
//       </button>

//       <div className="overflow-x-auto bg-white rounded-xl shadow-md">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Patient</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Doctor</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {records.map((r) => (
//               <tr key={r.id} className="hover:bg-gray-50">
//                 <td className="px-6 py-3">{r.id}</td>
//                 <td className="px-6 py-3">{r.patient}</td>
//                 <td className="px-6 py-3">{r.doctor}</td>
//                 <td className="px-6 py-3">{r.date}</td>
//                 <td className="px-6 py-3">{r.description}</td>
//                 <td className="px-6 py-3 space-x-2">
//                   <button className="text-blue-600 hover:underline">Edit</button>
//                   <button className="text-red-600 hover:underline">Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../hooks/useAuth";
import { getJSON, postJSON, patchJSON, deleteJSON } from "../../../lib/api";
import { ClipboardList, Plus, Pencil, Trash } from "lucide-react";

interface Record {
  _id?: string;
  patient: string;
  doctor: string;
  date: string;
  description: string;
}


export default function RecordsPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [records, setRecords] = useState<Record[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ patient: "", doctor: "", date: "", description: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Fetch records on load
  useEffect(() => {
    if (!loading) {
      if (!user) return router.push("/login");
      if (user.role !== "admin") return router.push("/unauthorized");
      fetchRecords();
    }
  }, [user, loading]);

  async function fetchRecords() {
    try {
      const data = await getJSON("/api/records");
      setRecords(data.records || []);
    } catch (err) {
      console.error(err);
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
 
    let data: { record: Record };

      
      if (editingId) {
        // Edit record
        data = await patchJSON(`/api/records/${editingId}`, form);
        setRecords(prev => prev.map(r => (r._id === editingId ? data.record : r)));
      } else {
        // Add new record
        data = await postJSON("/api/records", form);
        setRecords(prev => [...prev, data.record]);
      }
      setModalOpen(false);
      setForm({ patient: "", doctor: "", date: "", description: "" });
      setEditingId(null);
    } catch (err: any) {
      setError(err.message || "Failed to save record");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (record: Record) => {
    setForm({ patient: record.patient, doctor: record.doctor, date: record.date, description: record.description });
    setEditingId(record._id || null);
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this record?")) return;
    try {
      await deleteJSON(`/api/records/${id}`);
      setRecords(prev => prev.filter(r => r._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="mb-4 px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800 transition"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
        <ClipboardList size={28} /> Records
      </h1>

      <button
        onClick={() => setModalOpen(true)}
        className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-purple-700"
      >
        <Plus size={16} /> Add Record
      </button>

      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left font-semibold">ID</th>
              <th className="px-6 py-3 text-left font-semibold">Patient</th>
              <th className="px-6 py-3 text-left font-semibold">Doctor</th>
              <th className="px-6 py-3 text-left font-semibold">Date</th>
              <th className="px-6 py-3 text-left font-semibold">Description</th>
              <th className="px-6 py-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {records.map(r => (
              <tr key={r._id} className="hover:bg-gray-50">
                <td className="px-6 py-3">{r._id}</td>
                <td className="px-6 py-3">{r.patient}</td>
                <td className="px-6 py-3">{r.doctor}</td>
                <td className="px-6 py-3">{new Date(r.date).toLocaleDateString()}</td>
                <td className="px-6 py-3">{r.description}</td>
                <td className="px-6 py-3 space-x-2">
                  <button className="text-blue-600 hover:underline flex items-center gap-1" onClick={() => handleEdit(r)}>
                    <Pencil size={14} /> Edit
                  </button>
                  <button className="text-red-600 hover:underline flex items-center gap-1" onClick={() => handleDelete(r._id!)}>
                    <Trash size={14} /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg">
            <h3 className="text-xl font-bold mb-4">{editingId ? "Edit Record" : "Add Record"}</h3>
            <form onSubmit={handleSubmit} className="grid gap-3">
              <input name="patient" value={form.patient} onChange={handleChange} placeholder="Patient Name" required className="border border-gray-200 rounded-lg px-3 py-2" />
              <input name="doctor" value={form.doctor} onChange={handleChange} placeholder="Doctor Name" required className="border border-gray-200 rounded-lg px-3 py-2" />
              <input type="date" name="date" value={form.date} onChange={handleChange} required className="border border-gray-200 rounded-lg px-3 py-2" />
              <input name="description" value={form.description} onChange={handleChange} placeholder="Description" required className="border border-gray-200 rounded-lg px-3 py-2" />
              {error && <p className="text-red-600">{error}</p>}
              <div className="flex justify-end gap-2 mt-2">
                <button type="button" onClick={() => { setModalOpen(false); setEditingId(null); setForm({ patient: "", doctor: "", date: "", description: "" }); }} className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400">Cancel</button>
                <button type="submit" disabled={submitting} className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700">
                  {submitting ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
