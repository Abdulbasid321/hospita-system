
// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { Calendar, ArrowLeft } from "lucide-react";
// import { useAuth } from "../../../hooks/useAuth";

// interface Appointment {
//   _id: string;
//   doctor: string;
//   patient: string;
//   date: string;
//   status: "Pending" | "Confirmed" | "Cancelled";
// }

// export default function PatientAppointments() {
//   const router = useRouter();
//   const { user, loading } = useAuth();

//   const [appointments, setAppointments] = useState<Appointment[]>([]);
//   const [fetching, setFetching] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     if (!loading) {
//       if (!user) return router.push("/login");
//       if (user.role !== "patient") return router.push("/unauthorized");
//       fetchAppointments();
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [user, loading]);

//   // const fetchAppointments = async () => {
//   //   try {
//   //     setFetching(true);
//   //     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/appointments`, {
//   //       headers: {
//   //         Authorization: `Bearer ${localStorage.getItem("token")}`,
//   //       },
//   //     });
//   //     if (!res.ok) throw new Error("Failed to fetch appointments");
//   //     const data = await res.json();
//   //     setAppointments(data.appointments || []);
//   //   } catch (err: any) {
//   //     setError(err.message || "An error occurred while fetching appointments");
//   //   } finally {
//   //     setFetching(false);
//   //   }
//   // };
//   const fetchAppointments = async () => {
//   try {
//     setFetching(true);

//     // const res = await fetch("http://localhost:4000/api/appointments", {
//     //   headers: {
//     //     Authorization: `Bearer ${localStorage.getItem("token")}`,
//     //   },
//     // });
//     const res = await fetch("http://localhost:4000/api/appointments", {
//   method: "GET",
//   credentials: "include", // 👈 this allows cookies to be sent automatically
// });


//     if (!res.ok) throw new Error("Failed to fetch appointments");
//     const data = await res.json();
//     setAppointments(data.appointments || []);
//   } catch (err: any) {
//     setError(err.message || "An error occurred while fetching appointments");
//   } finally {
//     setFetching(false);
//   }
// };


//   if (loading || fetching) {
//     return (
//       <div className="flex justify-center items-center min-h-screen text-gray-500">
//         Loading appointments...
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center mt-10 text-red-500">
//         <p>{error}</p>
//         <button
//           onClick={fetchAppointments}
//           className="mt-4 px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700"
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* 🔙 Back Button */}
//       <button
//         onClick={() => router.push("/dashbaord/patient")}
//         className="flex items-center gap-2 mb-6 text-gray-700 hover:text-gray-900 font-medium"
//       >
//         <ArrowLeft size={20} /> Back to Dashboard
//       </button>

//       {/* 🗓️ Header */}
//       <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
//         <Calendar size={28} /> My Appointments
//       </h1>

//       {/* 📋 Appointments Table */}
//       {appointments.length > 0 ? (
//         <div className="overflow-x-auto bg-white rounded-xl shadow-md">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">#</th>
//                 <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Doctor</th>
//                 <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
//                 <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200">
//               {appointments.map((a, i) => (
//                 <tr key={a._id} className="hover:bg-gray-50">
//                   <td className="px-6 py-3">{i + 1}</td>
//                   <td className="px-6 py-3">{a.doctor}</td>
//                   <td className="px-6 py-3">
//                     {new Date(a.date).toLocaleDateString("en-US", {
//                       weekday: "short",
//                       month: "short",
//                       day: "numeric",
//                       year: "numeric",
//                     })}
//                   </td>
//                   <td
//                     className={`px-6 py-3 font-medium ${
//                       a.status === "Confirmed"
//                         ? "text-green-600"
//                         : a.status === "Cancelled"
//                         ? "text-red-600"
//                         : "text-yellow-600"
//                     }`}
//                   >
//                     {a.status}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       ) : (
//         <p className="text-gray-500 text-center mt-10">No appointments found.</p>
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, ArrowLeft, Plus } from "lucide-react";

interface Appointment {
  id: number;
  patient: string;
  date: string;
  status: string;
}

export default function PatientAppointments() {
  const router = useRouter();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [patient, setPatient] = useState("");
  const [date, setDate] = useState("");
  const [isReady, setIsReady] = useState(false);

  // ✅ Load existing appointments from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("doctorAppointments");
      if (stored) {
        setAppointments(JSON.parse(stored));
      } else {
        localStorage.setItem("doctorAppointments", JSON.stringify([]));
        setAppointments([]);
      }
      setIsReady(true);

      // Live sync between pages (Doctor/Admin/Patient)
      const handleStorageChange = () => {
        const updated = localStorage.getItem("doctorAppointments");
        if (updated) setAppointments(JSON.parse(updated));
      };
      window.addEventListener("storage", handleStorageChange);

      return () => window.removeEventListener("storage", handleStorageChange);
    }
  }, []);

  // ✅ Save whenever list changes (after hydration)
  useEffect(() => {
    if (isReady) {
      localStorage.setItem("doctorAppointments", JSON.stringify(appointments));
    }
  }, [appointments, isReady]);

  // ✅ Add new appointment
  const handleAddAppointment = () => {
    if (!patient || !date) {
      alert("Please fill all fields");
      return;
    }

    const newAppointment: Appointment = {
      id: Date.now(),
      patient,
      date,
      status: "Pending",
    };

    const updatedAppointments = [...appointments, newAppointment];
    setAppointments(updatedAppointments);
    localStorage.setItem("doctorAppointments", JSON.stringify(updatedAppointments));
    window.dispatchEvent(new Event("storage")); // notify others

    setShowModal(false);
    setPatient("");
    setDate("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Back Button */}
      <button
        onClick={() => router.push("/dashbaord/patient")}
        className="flex items-center gap-2 mb-6 text-gray-700 hover:text-gray-900 font-medium"
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-700 flex items-center gap-2">
          <Calendar size={28} /> My Appointments
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-sky-600 text-white px-4 py-2 rounded-lg hover:bg-sky-700"
        >
          <Plus size={16} /> Book Appointment
        </button>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Patient</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {appointments.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-3 text-center text-gray-500">
                  No appointments found.
                </td>
              </tr>
            ) : (
              appointments.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3">{a.id}</td>
                  <td className="px-6 py-3">{a.patient}</td>
                  <td className="px-6 py-3">{a.date}</td>
                  <td
                    className={`px-6 py-3 font-medium ${
                      a.status === "Confirmed"
                        ? "text-green-600"
                        : a.status === "Cancelled"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {a.status}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4 text-gray-700">Book Appointment</h2>

            <label className="block mb-2 text-sm font-medium text-gray-700">Patient Name</label>
            <input
              type="text"
              value={patient}
              onChange={(e) => setPatient(e.target.value)}
              className="w-full p-2 border rounded-lg mb-4"
              placeholder="Enter your name"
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
                className="px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700"
              >
                Book
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
