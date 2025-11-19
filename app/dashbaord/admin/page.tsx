// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "../../hooks/useAuth";
// import {
//     BarChart3,
//     Calendar,
//     ClipboardList,
//     Settings,
//     Stethoscope,
//     Users,
// } from "lucide-react";

// export default function AdminDashboard() {
//     const router = useRouter();
//     const { user, loading } = useAuth();

//     useEffect(() => {
//         if (!loading) {
//               if (!user) return router.push("/login");
//               if (user.role !== "admin") return router.push("/unauthorized");
//         }
//     }, [user, loading]);

//     if (loading) return <div className="text-center mt-10">Loading...</div>;

//     return (
//         <div className="min-h-screen bg-gray-50 text-gray-800">
//             {/* Navbar */}
//             <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
//                 <h1 className="text-2xl font-bold text-blue-600">🏥 HMS Admin</h1>
//                 <div className="flex items-center space-x-4">
//                     <span className="text-gray-600 font-medium">{user?.email}</span>
//                     <button
//                         onClick={() => router.push("/login")}
//                         className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
//                     >
//                         Logout
//                     </button>
//                 </div>
//             </nav>

//             {/* Main Content */}
//             <main className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
//                 {/* Sidebar */}
//                 <aside className="bg-white rounded-xl shadow-md p-4 md:col-span-1">
//                     <ul className="space-y-4">
//                         <li
//                             className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer"
//                             onClick={() => router.push("/dashbaord/admin/users")}
//                         >
//                             <Users size={20} /> Manage Users
//                         </li>
//                         <li
//                             className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer"
//                             onClick={() => router.push("/dashbaord/admin/appointment")}
//                         >
//                             <Calendar size={20} /> Appointments
//                         </li>
//                         <li
//                             className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer"
//                             onClick={() => router.push("/dashbaord/admin/doctors")}
//                         >
//                             <Stethoscope size={20} /> Doctors
//                         </li>
//                         <li
//                             className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer"
//                             onClick={() => router.push("/dashbaord/admin/records")}
//                         >
//                             <ClipboardList size={20} /> Records
//                         </li>
//                         <li
//                             className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer"
//                             onClick={() => router.push("/dashbaord/admin/settings")}
//                         >
//                             <Settings size={20} /> Settings
//                         </li>

//                     </ul>
//                 </aside>

//                 {/* Dashboard Overview */}
//                 <section className="md:col-span-3">
//                     <h2 className="text-3xl font-semibold text-gray-700 mb-6">
//                         Welcome, {user?.name || "Admin"} 👋
//                     </h2>

//                     {/* Stats Cards */}
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//                         {[
//                             { title: "Total Patients", value: 342, color: "bg-blue-100 text-blue-700" },
//                             { title: "Doctors", value: 28, color: "bg-green-100 text-green-700" },
//                             { title: "Appointments", value: 124, color: "bg-yellow-100 text-yellow-700" },
//                             { title: "Records", value: 890, color: "bg-purple-100 text-purple-700" },
//                         ].map((item) => (
//                             <div
//                                 key={item.title}
//                                 className={`p-6 rounded-xl shadow-sm ${item.color} hover:shadow-md transition`}
//                             >
//                                 <h3 className="font-medium text-sm">{item.title}</h3>
//                                 <p className="text-2xl font-bold">{item.value}</p>
//                             </div>
//                         ))}
//                     </div>

//                     {/* Recent Activity */}
//                     <div className="bg-white rounded-xl shadow-md p-6">
//                         <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
//                         <ul className="space-y-3">
//                             <li className="border-l-4 border-blue-500 pl-4 text-gray-600">
//                                 Dr. Smith added a new patient record.
//                             </li>
//                             <li className="border-l-4 border-green-500 pl-4 text-gray-600">
//                                 Appointment confirmed for Jane Doe.
//                             </li>
//                             <li className="border-l-4 border-yellow-500 pl-4 text-gray-600">
//                                 Dr. Emma updated lab results.
//                             </li>
//                         </ul>
//                     </div>
//                 </section>
//             </main>
//         </div>
//     );
// }





"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../hooks/useAuth";
import {
  Calendar,
  ClipboardList,
  Settings,
  Stethoscope,
  Users,
} from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  // --- AUTH + ROLE PROTECTION ---
//   useEffect(() => {
//     if (!loading) {
//       if (!user) return router.push("/login");
//       if (user.role !== "admin") return router.push("/unauthorized");
//     }
//   }, [user, loading]);
useEffect(() => {
  if (loading) return; // wait until localStorage loads completely

  if (!user) {
    return router.push("/login");
  }

  if (user.role !== "admin") {
    return router.push("/unauthorized");
  }
}, [loading, user]);


  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          🏥 HMS Admin Dashboard
        </h1>

        <div className="flex items-center space-x-4">
          <span className="text-gray-600 font-medium">{user?.email}</span>

          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <aside className="bg-white rounded-xl shadow-md p-4 md:col-span-1">
          <ul className="space-y-4">
            <li
              className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer"
              onClick={() => router.push("/dashbaord/admin/users")}
            >
              <Users size={20} /> Manage Users
            </li>

            <li
              className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer"
              onClick={() => router.push("/dashbaord/admin/appointment")}
            >
              <Calendar size={20} /> Appointments
            </li>

            <li
              className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer"
              onClick={() => router.push("/dashbaord/admin/doctors")}
            >
              <Stethoscope size={20} /> Doctors
            </li>

            <li
              className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer"
              onClick={() => router.push("/dashbaord/admin/records")}
            >
              <ClipboardList size={20} /> Records
            </li>

            <li
              className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer"
              onClick={() => router.push("/dashbaord/admin/settings")}
            >
              <Settings size={20} /> Settings
            </li>
          </ul>
        </aside>

        {/* Dashboard Overview */}
        <section className="md:col-span-3">
          <h2 className="text-3xl font-semibold text-gray-700 mb-6">
            Welcome, {user?.name || "Admin"} 👋
          </h2>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { title: "Total Patients", value: 342, color: "bg-blue-100 text-blue-700" },
              { title: "Doctors", value: 28, color: "bg-green-100 text-green-700" },
              { title: "Appointments", value: 124, color: "bg-yellow-100 text-yellow-700" },
              { title: "Records", value: 890, color: "bg-purple-100 text-purple-700" },
            ].map((item) => (
              <div
                key={item.title}
                className={`p-6 rounded-xl shadow-sm ${item.color} hover:shadow-md transition`}
              >
                <h3 className="font-medium text-sm">{item.title}</h3>
                <p className="text-2xl font-bold">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <ul className="space-y-3">
              <li className="border-l-4 border-blue-500 pl-4 text-gray-600">
                Dr. Smith added a new patient record.
              </li>
              <li className="border-l-4 border-green-500 pl-4 text-gray-600">
                Appointment confirmed for Jane Doe.
              </li>
              <li className="border-l-4 border-yellow-500 pl-4 text-gray-600">
                Dr. Emma updated lab results.
              </li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
