// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "../../../hooks/useAuth";
// import { ClipboardList, Plus } from "lucide-react";

// export default function RecordsPage() {
//   const router = useRouter();
//   const { user, loading } = useAuth();

//   const [records, setRecords] = useState([
//     { id: 1, patient: "John Doe", doctor: "Dr. Smith", date: "2025-10-20", description: "Regular Checkup" },
//     { id: 2, patient: "Jane Doe", doctor: "Dr. Emma", date: "2025-10-21", description: "Blood Test" },
//     { id: 3, patient: "Bob Johnson", doctor: "Dr. Smith", date: "2025-10-22", description: "X-Ray" },
//   ]);

//   useEffect(() => {
//     if (!loading) {
//       if (!user) return router.push("/login");
//       if (user.role !== "admin") return router.push("/unauthorized");
//     }
//   }, [user, loading]);

//   if (loading) return <div className="text-center mt-10">Loading...</div>;

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
//         <ClipboardList size={28} /> Records
//       </h1>

//       <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-purple-700">
//         <Plus size={16} /> Add Record
//       </button>

//       <div className="overflow-x-auto bg-white rounded-xl shadow-md">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Patient</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Doctor</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {records.map((r) => (
//               <tr key={r.id} className="hover:bg-gray-50">
//                 <td className="px-6 py-3">{r.id}</td>
//                 <td className="px-6 py-3">{r.patient}</td>
//                 <td className="px-6 py-3">{r.doctor}</td>
//                 <td className="px-6 py-3">{r.date}</td>
//                 <td className="px-6 py-3">{r.description}</td>
//                 <td className="px-6 py-3 space-x-2">
//                   <button className="text-blue-600 hover:underline">Edit</button>
//                   <button className="text-red-600 hover:underline">Delete</button>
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
import { ClipboardList, Plus, ArrowLeft } from "lucide-react";

interface Record {
  id: number;
  patient: string;
  date: string;
  description: string;
}

export default function DoctorRecords() {
  const router = useRouter();

  const [records, setRecords] = useState<Record[]>([]);
  const [showModal, setShowModal] = useState(false);

  // Form states
  const [patient, setPatient] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  // Load records from localStorage on mount
  useEffect(() => {
    const savedRecords = localStorage.getItem("doctorRecords");
    if (savedRecords) {
      setRecords(JSON.parse(savedRecords));
    }
  }, []);

  // Save records to localStorage whenever records change
  useEffect(() => {
    localStorage.setItem("doctorRecords", JSON.stringify(records));
  }, [records]);

  const handleAddRecord = () => {
    if (!patient || !date || !description) {
      alert("Please fill all fields");
      return;
    }

    const newRecord: Record = {
      id: records.length > 0 ? records[records.length - 1].id + 1 : 1,
      patient,
      date,
      description,
    };

    setRecords([...records, newRecord]);
    setShowModal(false);

    // Reset form fields
    setPatient("");
    setDate("");
    setDescription("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Back Button */}
      <button
        onClick={() => router.push("/dashboard/doctor")}
        className="flex items-center gap-2 mb-6 text-gray-700 hover:text-gray-900 font-medium"
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
        <ClipboardList size={28} /> My Records
      </h1>

      <button
        onClick={() => setShowModal(true)}
        className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-purple-700"
      >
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
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {records.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-3 text-center text-gray-500">
                  No records found.
                </td>
              </tr>
            ) : (
              records.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3">{r.id}</td>
                  <td className="px-6 py-3">{r.patient}</td>
                  <td className="px-6 py-3">{r.date}</td>
                  <td className="px-6 py-3">{r.description}</td>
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
            <h2 className="text-xl font-bold mb-4 text-gray-700">Add New Record</h2>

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

            <label className="block mb-2 text-sm font-medium text-gray-700">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border rounded-lg mb-4"
              placeholder="Enter description"
              rows={3}
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-lg border hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleAddRecord}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                Add Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
