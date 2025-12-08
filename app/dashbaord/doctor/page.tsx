// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "../../hooks/useAuth";
// import { Users, Calendar, ClipboardList } from "lucide-react";

// export default function DoctorDashboard() {
//   const router = useRouter();
//   const { user, loading } = useAuth();

//   useEffect(() => {
//     if (!loading) {
//     //   if (!user) return router.push("/login");
//     //   if (user.role !== "doctor") return router.push("/unauthorized");
//     }
//   }, [user, loading]);

//   if (loading) return <div className="text-center mt-10">Loading...</div>;

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Navbar */}
//       <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
//         <h1 className="text-2xl font-bold text-green-600">🏥 Doctor Dashboard</h1>
//         <div className="flex items-center space-x-4">
//           <span className="text-gray-600 font-medium">{user?.email}</span>
//           <button
//             onClick={() => router.push("/login")}
//             className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
//           >
//             Logout
//           </button>
//         </div>
//       </nav>

//       {/* Sidebar + Main Content */}
//       <div className="grid md:grid-cols-5 gap-6 p-6">
//         {/* Sidebar */}
//         <aside className="bg-white rounded-xl shadow-md p-4 md:col-span-1 space-y-4">
//           <ul className="space-y-4">
//             <li
//               className="flex items-center gap-3 text-green-600 font-semibold cursor-pointer hover:text-green-800"
//               onClick={() => router.push("/dashbaord/doctor")}
//             >
//               <Calendar size={20} /> Overview
//             </li>
//             <li
//               className="flex items-center gap-3 text-gray-600 hover:text-green-600 cursor-pointer"
//               onClick={() => router.push("/dashbaord/doctor/patients")}
//             >
//               <Users size={20} /> Patients
//             </li>
//             <li
//               className="flex items-center gap-3 text-gray-600 hover:text-green-600 cursor-pointer"
//               onClick={() => router.push("/dashbaord/doctor/appointments")}
//             >
//               <Calendar size={20} /> Appointments
//             </li>
//             <li
//               className="flex items-center gap-3 text-gray-600 hover:text-green-600 cursor-pointer"
//               onClick={() => router.push("/dashbaord/doctor/records")}
//             >
//               <ClipboardList size={20} /> Records
//             </li>
//           </ul>
//         </aside>

//         {/* Overview Section */}
//         <main className="md:col-span-4 p-4 space-y-6">
//           <h2 className="text-3xl font-semibold text-gray-700">
//             Welcome, Dr. {user?.name || "Doctor"} 👋
//           </h2>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[
//               { title: "My Patients", value: 45, color: "bg-green-100 text-green-700" },
//               { title: "Appointments Today", value: 12, color: "bg-yellow-100 text-yellow-700" },
//               { title: "Pending Records", value: 8, color: "bg-purple-100 text-purple-700" },
//             ].map((item) => (
//               <div
//                 key={item.title}
//                 className={`p-6 rounded-xl shadow-sm ${item.color} hover:shadow-md transition`}
//               >
//                 <h3 className="font-medium text-sm">{item.title}</h3>
//                 <p className="text-2xl font-bold">{item.value}</p>
//               </div>
//             ))}
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Users, Calendar, ClipboardList } from "lucide-react";

export default function DoctorDashboard() {
  const router = useRouter();

  const [patientsCount, setPatientsCount] = useState(0);
  const [appointmentsCount, setAppointmentsCount] = useState(0);
  const [recordsCount, setRecordsCount] = useState(0);

  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);
  // 🧮 Function to read counts from localStorage
  const updateCounts = () => {
    if (typeof window !== "undefined") {
      const storedPatients = JSON.parse(localStorage.getItem("doctorPatients") || "[]");
      const storedAppointments = JSON.parse(localStorage.getItem("doctorAppointments") || "[]");
      const storedRecords = JSON.parse(localStorage.getItem("doctorRecords") || "[]");

      setPatientsCount(storedPatients.length);
      setAppointmentsCount(storedAppointments.length);
      setRecordsCount(storedRecords.length);
    }
  };

  // 🟢 Run once on mount
  useEffect(() => {
    updateCounts();
  }, []);

  // 🔁 Listen for storage changes (cross-tab updates)
  useEffect(() => {
    const handleStorageChange = () => updateCounts();
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // 🔂 Small internal polling (for same-tab updates)
  useEffect(() => {
    const interval = setInterval(updateCounts, 1000); // check every second
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-green-600">🏥 Doctor Dashboard</h1>
        <div className="flex items-center space-x-4">
          <span className="text-gray-600 font-medium">doctor@example.com</span>
          <button
            onClick={() => router.push("/login")}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Sidebar + Main Content */}
      <div className="grid md:grid-cols-5 gap-6 p-6">
        {/* Sidebar */}
        <aside className="bg-white rounded-xl shadow-md p-4 md:col-span-1 space-y-4">
          <ul className="space-y-4">
            <li
              className="flex items-center gap-3 text-green-600 font-semibold cursor-pointer hover:text-green-800"
              onClick={() => router.push("/dashbaord/doctor")}
            >
              <Calendar size={20} /> Overview
            </li>
            <li
              className="flex items-center gap-3 text-gray-600 hover:text-green-600 cursor-pointer"
              onClick={() => router.push("/dashbaord/doctor/patients")}
            >
              <Users size={20} /> Patients
            </li>
            <li
              className="flex items-center gap-3 text-gray-600 hover:text-green-600 cursor-pointer"
              onClick={() => router.push("/dashbaord/doctor/appointments")}
            >
              <Calendar size={20} /> Appointments
            </li>
            <li
              className="flex items-center gap-3 text-gray-600 hover:text-green-600 cursor-pointer"
              onClick={() => router.push("/dashbaord/doctor/records")}
            >
              <ClipboardList size={20} /> Records
            </li>
          </ul>
        </aside>

        {/* Overview Section */}
        {/* <main className="md:col-span-4 p-4 space-y-6">
          <h2 className="text-3xl font-semibold text-gray-700">
            Welcome, Dr. Smith 👋
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl shadow-sm bg-green-100 text-green-700 hover:shadow-md transition">
              <h3 className="font-medium text-sm">My Patients</h3>
              <p className="text-2xl font-bold">{patientsCount}</p>
            </div>

            <div className="p-6 rounded-xl shadow-sm bg-yellow-100 text-yellow-700 hover:shadow-md transition">
              <h3 className="font-medium text-sm">Appointments</h3>
              <p className="text-2xl font-bold">{appointmentsCount}</p>
            </div>

            <div className="p-6 rounded-xl shadow-sm bg-purple-100 text-purple-700 hover:shadow-md transition">
              <h3 className="font-medium text-sm">Records</h3>
              <p className="text-2xl font-bold">{recordsCount}</p>
            </div>
          </div>
        </main> */}

        <main className="md:col-span-4 p-4 space-y-6">
          <h2 className="text-3xl font-semibold text-gray-700">
            Welcome, {user?.name || "Doctor"} 👋
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl shadow-sm bg-green-100 text-green-700 hover:shadow-md transition">
              <h3 className="font-medium text-sm">My Patients</h3>
              <p className="text-2xl font-bold">{patientsCount}</p>
            </div>

            <div className="p-6 rounded-xl shadow-sm bg-yellow-100 text-yellow-700 hover:shadow-md transition">
              <h3 className="font-medium text-sm">Appointments</h3>
              <p className="text-2xl font-bold">{appointmentsCount}</p>
            </div>

            <div className="p-6 rounded-xl shadow-sm bg-purple-100 text-purple-700 hover:shadow-md transition">
              <h3 className="font-medium text-sm">Records</h3>
              <p className="text-2xl font-bold">{recordsCount}</p>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
}
