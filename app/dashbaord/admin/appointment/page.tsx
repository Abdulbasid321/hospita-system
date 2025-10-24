// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "../../../hooks/useAuth";
// import { getJSON, postJSON, patchJSON } from "../../../lib/api"; // we'll add patchJSON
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

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setError(null);
//     try {
//       const data = await postJSON("/api/appointments", form); // point to backend
//       setAppointments(prev => [...prev, data.appointment]);
//       setModalOpen(false);
//       setForm({ patient: "", doctor: "", date: "" });
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const updateStatus = async (id: string, status: string) => {
//     try {
//       const data = await patchJSON(`/api/appointments/${id}/status`, { status });
//       setAppointments(prev => prev.map(a => (a._id === id ? data.appointment : a)));
//     } catch (err) {
//       console.error(err);
//     }
//   };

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
//               <tr key={a._id} className="hover:bg-gray-50">
//                 <td className="px-6 py-3">{a._id}</td>
//                 <td className="px-6 py-3">{a.patient}</td>
//                 <td className="px-6 py-3">{a.doctor}</td>
//                 <td className="px-6 py-3">{new Date(a.date).toLocaleDateString()}</td>
//                 <td className="px-6 py-3">{a.status}</td>
//                 <td className="px-6 py-3 space-x-2 flex flex-wrap">
//                   <button
//                     className="flex items-center gap-1 text-green-600 hover:underline"
//                     onClick={() => updateStatus(a._id, "Confirmed")}
//                   >
//                     <Check size={14} /> Confirm
//                   </button>
//                   <button
//                     className="flex items-center gap-1 text-yellow-600 hover:underline"
//                     onClick={() => updateStatus(a._id, "Pending")}
//                   >
//                     <Clock size={14} /> Pending
//                   </button>
//                   <button
//                     className="flex items-center gap-1 text-red-600 hover:underline"
//                     onClick={() => updateStatus(a._id, "Cancelled")}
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
import { Calendar, Plus, Check, X, Clock, Trash2 } from "lucide-react";

interface Appointment {
  id: string; // normalized id field instead of _id
  patient: string;
  doctor: string;
  date: string; // ISO string
  status: "Confirmed" | "Pending" | "Cancelled" | string;
}

const STORAGE_KEY = "doctorAppointments";

function getAppointmentsFromStorage(): Appointment[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    const parsed = JSON.parse(data);
    // Normalize _id to id for consistency
    return parsed.map((a: any) => ({
      id: a.id || a._id,
      patient: a.patient,
      doctor: a.doctor,
      date: a.date,
      status: a.status,
    }));
  } catch {
    return [];
  }
}

function saveAppointmentsToStorage(appointments: Appointment[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
}

export default function Appointments() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ patient: "", doctor: "", date: "" });
  const [submitting, setSubmitting] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

useEffect(() => {
  if (!loading) {
    if (!user) return router.push("/login");
    if (user.role !== "admin") return router.push("/unauthorized");
    const stored = getAppointmentsFromStorage();
    setAppointments(stored);
  }
}, [user, loading, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      // create a new appointment with unique ID (timestamp + random)
      const newAppointment: Appointment = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        patient: form.patient.trim(),
        doctor: form.doctor.trim(),
        date: form.date,
        status: "Pending",
      };

      const updatedAppointments = [...appointments, newAppointment];
      setAppointments(updatedAppointments);
      saveAppointmentsToStorage(updatedAppointments);

      setModalOpen(false);
      setForm({ patient: "", doctor: "", date: "" });
    } catch (err: any) {
      setError(err.message || "Failed to add appointment");
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatus = (id: string, status: string) => {
    setUpdatingId(id);

    const updatedAppointments = appointments.map((a) =>
      a.id === id ? { ...a, status } : a
    );

    setAppointments(updatedAppointments);
    saveAppointmentsToStorage(updatedAppointments);

    setUpdatingId(null);
  };

  const deleteAppointment = (id: string) => {
    const filtered = appointments.filter((a) => a.id !== id);
    setAppointments(filtered);
    saveAppointmentsToStorage(filtered);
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
            {appointments.length === 0 ? (
              <tr key="no-appointments">
                <td
                  colSpan={6}
                  className="px-6 py-3 text-center text-gray-500"
                >
                  No appointments found.
                </td>
              </tr>
            ) : (
              appointments.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3">{a.id}</td>
                  <td className="px-6 py-3">{a.patient}</td>
                  <td className="px-6 py-3">{a.doctor}</td>
                  <td className="px-6 py-3">
                    {new Date(a.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-3">{a.status}</td>
                  <td className="px-6 py-3 space-x-2 flex flex-wrap">
                    <button
                      disabled={updatingId === a.id}
                      className={`flex items-center gap-1 text-green-600 hover:underline ${
                        updatingId === a.id ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                      onClick={() => updateStatus(a.id, "Confirmed")}
                    >
                      <Check size={14} /> Confirm
                    </button>
                    <button
                      disabled={updatingId === a.id}
                      className={`flex items-center gap-1 text-yellow-600 hover:underline ${
                        updatingId === a.id ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                      onClick={() => updateStatus(a.id, "Pending")}
                    >
                      <Clock size={14} /> Pending
                    </button>
                    <button
                      disabled={updatingId === a.id}
                      className={`flex items-center gap-1 text-red-600 hover:underline ${
                        updatingId === a.id ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                      onClick={() => updateStatus(a.id, "Cancelled")}
                    >
                      <X size={14} /> Cancel
                    </button>
                    <button
                      className="flex items-center gap-1 text-red-500 hover:underline"
                      onClick={() => deleteAppointment(a.id)}
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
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
