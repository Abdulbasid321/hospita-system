// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "../../../hooks/useAuth";
// import { getJSON, postJSON } from "../../../lib/api";
// import { Calendar, Plus, Check, X, Clock } from "lucide-react";

// export default function Appointments() {
//   const router = useRouter();
//   const { user, loading } = useAuth();
//   const [appointments, setAppointments] = useState<any[]>([]);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [form, setForm] = useState({ patient: "", doctor: "", date: "" });
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     if (!loading) {
//       if (!user) return router.push("/login");
//       if (user.role !== "admin") return router.push("/unauthorized");
//       fetchAppointments();
//     }
//   }, [user, loading]);

//   async function fetchAppointments() {
//     try {
//       const data = await getJSON("/api/appointments");
//       setAppointments(data.appointments || []);
//     } catch (err) {
//       console.error(err);
//     }
//   }

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

// const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();
//   setSubmitting(true);
//   setError(null);
//   try {
//     const data = await postJSON("/appointments", form); // postJSON already prepends http://localhost:4000
//     setAppointments(prev => [...prev, data.appointment]);
//     setModalOpen(false);
//     setForm({ patient: "", doctor: "", date: "" });
//   } catch (err: any) {
//     setError(err.message);
//   } finally {
//     setSubmitting(false);
//   }
// };

// const updateStatus = async (id: string, status: string) => {
//   try {
//     const response = await fetch(`http://localhost:4000/appointments/${id}/status`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ status }),
//     });

//     const data = await response.json();
//     if (!response.ok) throw new Error(data.message || "Failed to update status");

//     // Update state
//     setAppointments(prev => prev.map(a => (a._id === id ? data.appointment : a)));
//   } catch (err) {
//     console.error(err);
//   }
// };


//   if (loading) return <div className="text-center mt-10">Loading...</div>;

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* Back Button */}
//       <button
//         onClick={() => router.back()}
//         className="mb-4 px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800 transition"
//       >
//         ← Back
//       </button>

//       <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
//         <Calendar size={28} /> Appointments
//       </h1>

//       {/* Add Appointment */}
//       <button
//         onClick={() => setModalOpen(true)}
//         className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-green-700"
//       >
//         <Plus size={16} /> Add Appointment
//       </button>

//       {/* Appointments Table */}
//       <div className="overflow-x-auto bg-white rounded-xl shadow-md">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-6 py-3 text-left font-semibold">ID</th>
//               <th className="px-6 py-3 text-left font-semibold">Patient</th>
//               <th className="px-6 py-3 text-left font-semibold">Doctor</th>
//               <th className="px-6 py-3 text-left font-semibold">Date</th>
//               <th className="px-6 py-3 text-left font-semibold">Status</th>
//               <th className="px-6 py-3 text-left font-semibold">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {appointments.map(a => (
//               <tr key={a.id} className="hover:bg-gray-50">
//                 <td className="px-6 py-3">{a.id}</td>
//                 <td className="px-6 py-3">{a.patient}</td>
//                 <td className="px-6 py-3">{a.doctor}</td>
//                 <td className="px-6 py-3">{new Date(a.date).toLocaleDateString()}</td>
//                 <td className="px-6 py-3">{a.status}</td>
//                 <td className="px-6 py-3 space-x-2 flex flex-wrap">
//                   <button
//                     className="flex items-center gap-1 text-green-600 hover:underline"
//                     onClick={() => updateStatus(a.id, "Confirmed")}
//                   >
//                     <Check size={14} /> Confirm
//                   </button>
//                   <button
//                     className="flex items-center gap-1 text-yellow-600 hover:underline"
//                     onClick={() => updateStatus(a.id, "Pending")}
//                   >
//                     <Clock size={14} /> Pending
//                   </button>
//                   <button
//                     className="flex items-center gap-1 text-red-600 hover:underline"
//                     onClick={() => updateStatus(a.id, "Cancelled")}
//                   >
//                     <X size={14} /> Cancel
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Modal Form */}
//       {modalOpen && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg">
//             <h3 className="text-xl font-bold mb-4">Add Appointment</h3>
//             <form onSubmit={handleSubmit} className="grid gap-3">
//               <input
//                 name="patient"
//                 value={form.patient}
//                 onChange={handleChange}
//                 placeholder="Patient Name"
//                 required
//                 className="border border-gray-200 rounded-lg px-3 py-2"
//               />
//               <input
//                 name="doctor"
//                 value={form.doctor}
//                 onChange={handleChange}
//                 placeholder="Doctor Name"
//                 required
//                 className="border border-gray-200 rounded-lg px-3 py-2"
//               />
//               <input
//                 type="date"
//                 name="date"
//                 value={form.date}
//                 onChange={handleChange}
//                 required
//                 className="border border-gray-200 rounded-lg px-3 py-2"
//               />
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
//                   {submitting ? "Adding..." : "Add"}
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
import { useAuth } from "../../../hooks/useAuth";
import { getJSON, postJSON, patchJSON } from "../../../lib/api"; // we'll add patchJSON
import { Calendar, Plus, Check, X, Clock } from "lucide-react";

export default function Appointments() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ patient: "", doctor: "", date: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading) {
      if (!user) return router.push("/login");
      if (user.role !== "admin") return router.push("/unauthorized");
      fetchAppointments();
    }
  }, [user, loading]);

  async function fetchAppointments() {
    try {
      const data = await getJSON("/api/appointments");
      setAppointments(data.appointments || []);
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
      const data = await postJSON("/api/appointments", form); // point to backend
      setAppointments(prev => [...prev, data.appointment]);
      setModalOpen(false);
      setForm({ patient: "", doctor: "", date: "" });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const data = await patchJSON(`/api/appointments/${id}/status`, { status });
      setAppointments(prev => prev.map(a => (a._id === id ? data.appointment : a)));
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
        <Calendar size={28} /> Appointments
      </h1>

      {/* Add Appointment */}
      <button
        onClick={() => setModalOpen(true)}
        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-green-700"
      >
        <Plus size={16} /> Add Appointment
      </button>

      {/* Appointments Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left font-semibold">ID</th>
              <th className="px-6 py-3 text-left font-semibold">Patient</th>
              <th className="px-6 py-3 text-left font-semibold">Doctor</th>
              <th className="px-6 py-3 text-left font-semibold">Date</th>
              <th className="px-6 py-3 text-left font-semibold">Status</th>
              <th className="px-6 py-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {appointments.map(a => (
              <tr key={a._id} className="hover:bg-gray-50">
                <td className="px-6 py-3">{a._id}</td>
                <td className="px-6 py-3">{a.patient}</td>
                <td className="px-6 py-3">{a.doctor}</td>
                <td className="px-6 py-3">{new Date(a.date).toLocaleDateString()}</td>
                <td className="px-6 py-3">{a.status}</td>
                <td className="px-6 py-3 space-x-2 flex flex-wrap">
                  <button
                    className="flex items-center gap-1 text-green-600 hover:underline"
                    onClick={() => updateStatus(a._id, "Confirmed")}
                  >
                    <Check size={14} /> Confirm
                  </button>
                  <button
                    className="flex items-center gap-1 text-yellow-600 hover:underline"
                    onClick={() => updateStatus(a._id, "Pending")}
                  >
                    <Clock size={14} /> Pending
                  </button>
                  <button
                    className="flex items-center gap-1 text-red-600 hover:underline"
                    onClick={() => updateStatus(a._id, "Cancelled")}
                  >
                    <X size={14} /> Cancel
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
            <h3 className="text-xl font-bold mb-4">Add Appointment</h3>
            <form onSubmit={handleSubmit} className="grid gap-3">
              <input
                name="patient"
                value={form.patient}
                onChange={handleChange}
                placeholder="Patient Name"
                required
                className="border border-gray-200 rounded-lg px-3 py-2"
              />
              <input
                name="doctor"
                value={form.doctor}
                onChange={handleChange}
                placeholder="Doctor Name"
                required
                className="border border-gray-200 rounded-lg px-3 py-2"
              />
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
                className="border border-gray-200 rounded-lg px-3 py-2"
              />
              {error && <p className="text-red-600">{error}</p>}
              <div className="flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
                >
                  {submitting ? "Adding..." : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
