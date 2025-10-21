"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../hooks/useAuth";
import { Users, Plus, ArrowLeft } from "lucide-react";

export default function PatientsPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [patients, setPatients] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", age: 32 },
    { id: 2, name: "Jane Doe", email: "jane@example.com", age: 28 },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", age: 45 },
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
        <Users size={28} /> My Patients
      </h1>

      <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-blue-700">
        <Plus size={16} /> Add Patient
      </button>

      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Age</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {patients.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-6 py-3">{p.id}</td>
                <td className="px-6 py-3">{p.name}</td>
                <td className="px-6 py-3">{p.email}</td>
                <td className="px-6 py-3">{p.age}</td>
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
