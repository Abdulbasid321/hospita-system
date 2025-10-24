// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "../../../hooks/useAuth";
// import { Calendar, Plus, Check, X, Clock, ArrowLeft } from "lucide-react";

// export default function DoctorAppointments() {
//   const router = useRouter();
//   const { user, loading } = useAuth();

//   const [appointments, setAppointments] = useState([
//     { id: 1, patient: "John Doe", date: "2025-10-20", status: "Pending" },
//     { id: 2, patient: "Jane Doe", date: "2025-10-21", status: "Confirmed" },
//     { id: 3, patient: "Bob Johnson", date: "2025-10-22", status: "Cancelled" },
//   ]);

//   useEffect(() => {
//     if (!loading) {
//     //   if (!user) return router.push("/login");
//     //   if (user.role !== "doctor") return router.push("/unauthorized");
//     }
//   }, [user, loading]);

//   if (loading) return <div className="text-center mt-10">Loading...</div>;

//   const updateStatus = (id: number, newStatus: string) => {
//     setAppointments((prev) =>
//       prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* Back Button */}
//       <button
//         onClick={() => router.push("/dashbaord/doctor")}
//         className="flex items-center gap-2 mb-6 text-gray-700 hover:text-gray-900 font-medium"
//       >
//         <ArrowLeft size={20} /> Back to Dashboard
//       </button>

//       <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
//         <Calendar size={28} /> My Appointments
//       </h1>

//       <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-green-700">
//         <Plus size={16} /> Add Appointment
//       </button>

//       <div className="overflow-x-auto bg-white rounded-xl shadow-md">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Patient</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {appointments.map((a) => (
//               <tr key={a.id} className="hover:bg-gray-50">
//                 <td className="px-6 py-3">{a.id}</td>
//                 <td className="px-6 py-3">{a.patient}</td>
//                 <td className="px-6 py-3">{a.date}</td>
//                 <td className="px-6 py-3">{a.status}</td>
//                 <td className="px-6 py-3 flex flex-wrap gap-2">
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
//     </div>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Plus, Check, X, Clock, ArrowLeft, Trash2 } from "lucide-react";

interface Appointment {
  id: number;
  patient: string;
  date: string;
  status: string;
}

export default function DoctorAppointments() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [showModal, setShowModal] = useState(false);

  // Form state for adding appointment
  const [patient, setPatient] = useState("");
  const [date, setDate] = useState("");
  const [isReady, setIsReady] = useState(false);

  // ✅ Load from localStorage safely (after hydration)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("doctorAppointments");
      if (stored) {
        setAppointments(JSON.parse(stored));
      } else {
        const defaultData: Appointment[] = [
          { id: 1, patient: "John Doe", date: "2025-10-20", status: "Pending" },
          { id: 2, patient: "Jane Doe", date: "2025-10-21", status: "Confirmed" },
          { id: 3, patient: "Bob Johnson", date: "2025-10-22", status: "Cancelled" },
        ];
        setAppointments(defaultData);
        localStorage.setItem("doctorAppointments", JSON.stringify(defaultData));
      }
      setIsReady(true);
    }
  }, []);

  // ✅ Save to localStorage when appointments change
  useEffect(() => {
    if (isReady) {
      localStorage.setItem("doctorAppointments", JSON.stringify(appointments));
    }
  }, [appointments, isReady]);

  const updateStatus = (id: number, newStatus: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
    );
  };

  const handleAddAppointment = () => {
    if (!patient || !date) {
      alert("Please fill in all fields");
      return;
    }

    const newAppointment: Appointment = {
      id: Date.now(),
      patient,
      date,
      status: "Pending",
    };

    setAppointments((prev) => [...prev, newAppointment]);
    setShowModal(false);
    setPatient("");
    setDate("");
  };

  const deleteAppointment = (id: number) => {
    if (confirm("Are you sure you want to delete this appointment?")) {
      setAppointments((prev) => prev.filter((a) => a.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Back Button */}
      <button
        onClick={() => router.push("/dashbaord/doctor")}
        className="flex items-center gap-2 mb-6 text-gray-700 hover:text-gray-900 font-medium"
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
        <Calendar size={28} /> My Appointments
      </h1>

      <button
        onClick={() => setShowModal(true)}
        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-green-700"
      >
        <Plus size={16} /> Add Appointment
      </button>

      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Patient</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {appointments.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-3 text-center text-gray-500">
                  No appointments found.
                </td>
              </tr>
            ) : (
              appointments.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3">{a.id}</td>
                  <td className="px-6 py-3">{a.patient}</td>
                  <td className="px-6 py-3">{a.date}</td>
                  <td className="px-6 py-3">{a.status}</td>
                  <td className="px-6 py-3 flex flex-wrap gap-2">
                    <button
                      className="flex items-center gap-1 text-green-600 hover:underline"
                      onClick={() => updateStatus(a.id, "Confirmed")}
                    >
                      <Check size={14} /> Confirm
                    </button>
                    <button
                      className="flex items-center gap-1 text-yellow-600 hover:underline"
                      onClick={() => updateStatus(a.id, "Pending")}
                    >
                      <Clock size={14} /> Pending
                    </button>
                    <button
                      className="flex items-center gap-1 text-red-600 hover:underline"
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

      {/* Add Appointment Modal */}
      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4 text-gray-700">Add New Appointment</h2>

            <label className="block mb-2 text-sm font-medium text-gray-700">Patient Name</label>
            <input
              type="text"
              value={patient}
              onChange={(e) => setPatient(e.target.value)}
              className="w-full p-2 border rounded-lg mb-4"
              placeholder="Enter patient name"
            />

            <label className="block mb-2 text-sm font-medium text-gray-700">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-2 border rounded-lg mb-4"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-lg border hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleAddAppointment}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Add Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
