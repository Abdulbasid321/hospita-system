"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../hooks/useAuth";
import { Calendar, ClipboardList } from "lucide-react";

export default function PatientDashboard() {
  const router = useRouter();
  const { user, loading } = useAuth();

  // useEffect(() => {
  //   if (!loading) {
  //     if (!user) return router.push("/login");
  //     if (user.role !== "patient") return router.push("/unauthorized");
  //   }
  // }, [user, loading]);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">🏥 Patient Dashbaord</h1>
        <div className="flex items-center space-x-4">
          <span className="text-gray-600 font-medium">{user?.email}</span>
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
              className="flex items-center gap-3 text-blue-600 font-semibold cursor-pointer hover:text-blue-800"
              onClick={() => router.push("/dashbaord/patient")}
            >
              <Calendar size={20} /> Overview
            </li>
            <li
              className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer"
              onClick={() => router.push("/dashbaord/patient/appointment")}
            >
              <Calendar size={20} /> My Appointments
            </li>
            <li
              className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer"
              onClick={() => router.push("/dashbaord/patient/record")}
            >
              <ClipboardList size={20} /> My Records
            </li>
          </ul>
        </aside>

        {/* Overview Section */}
        <main className="md:col-span-4 p-4 space-y-6">
          <h2 className="text-3xl font-semibold text-gray-700">
            Welcome, {user?.name || "Patient"} 👋
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Upcoming Appointments", value: 3, color: "bg-yellow-100 text-yellow-700" },
              { title: "Completed Appointments", value: 5, color: "bg-green-100 text-green-700" },
              { title: "My Records", value: 12, color: "bg-purple-100 text-purple-700" },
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
        </main>
      </div>
    </div>
  );
}
