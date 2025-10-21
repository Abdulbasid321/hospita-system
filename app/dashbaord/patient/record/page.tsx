"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../hooks/useAuth";
import { ClipboardList, ArrowLeft } from "lucide-react";

export default function PatientRecords() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [records] = useState([
    { id: 1, doctor: "Dr. Smith", date: "2025-10-20", description: "Regular Checkup" },
    { id: 2, doctor: "Dr. Emma", date: "2025-10-21", description: "Blood Test" },
    { id: 3, doctor: "Dr. Adams", date: "2025-10-22", description: "X-Ray" },
  ]);

  useEffect(() => {
    if (!loading) {
    //   if (!user) return router.push("/login");
    //   if (user.role !== "patient") return router.push("/unauthorized");
    }
  }, [user, loading]);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <button
        onClick={() => router.push("/dashbaord/patient")}
        className="flex items-center gap-2 mb-6 text-gray-700 hover:text-gray-900 font-medium"
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
        <ClipboardList size={28} /> My Records
      </h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Doctor</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {records.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="px-6 py-3">{r.id}</td>
                <td className="px-6 py-3">{r.doctor}</td>
                <td className="px-6 py-3">{r.date}</td>
                <td className="px-6 py-3">{r.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
