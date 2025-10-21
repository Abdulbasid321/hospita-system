"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../hooks/useAuth";
import { ClipboardList, Plus, ArrowLeft } from "lucide-react";

export default function DoctorRecords() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [records, setRecords] = useState([
    { id: 1, patient: "John Doe", date: "2025-10-20", description: "Regular Checkup" },
    { id: 2, patient: "Jane Doe", date: "2025-10-21", description: "Blood Test" },
    { id: 3, patient: "Bob Johnson", date: "2025-10-22", description: "X-Ray" },
  ]);

  useEffect(() => {
    if (!loading) {
    //   if (!user) return router.push("/login");
    //   if (user.role !== "doctor") return router.push("/unauthorized");
    }
  }, [user, loading]);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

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
        <ClipboardList size={28} /> My Records
      </h1>

      <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-purple-700">
        <Plus size={16} /> Add Record
      </button>

      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Patient</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {records.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="px-6 py-3">{r.id}</td>
                <td className="px-6 py-3">{r.patient}</td>
                <td className="px-6 py-3">{r.date}</td>
                <td className="px-6 py-3">{r.description}</td>
                <td className="px-6 py-3 space-x-2">
                  <button className="text-blue-600 hover:underline">Edit</button>
                  <button className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
