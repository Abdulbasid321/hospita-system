// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "../../../hooks/useAuth";
// import { Users, Plus, ArrowLeft } from "lucide-react";

// interface Patient {
//   id: number;
//   name: string;
//   email: string;
//   age: number;
// }

// export default function PatientsPage() {
//   const router = useRouter();
//   const { user, loading } = useAuth();

//   const [patients, setPatients] = useState<Patient[]>([]);

//   useEffect(() => {
//     if (!loading) {
//       // Load patients from localStorage
//       const stored = localStorage.getItem("doctorPatients");
//       if (stored) {
//         setPatients(JSON.parse(stored));
//       }
//       // else: empty list
//     }
//   }, [loading]);

//   // Save patients to localStorage whenever they change
//   useEffect(() => {
//     localStorage.setItem("doctorPatients", JSON.stringify(patients));
//   }, [patients]);

//   const deletePatient = (id: number) => {
//     if (confirm("Are you sure you want to delete this patient?")) {
//       setPatients((prev) => prev.filter((p) => p.id !== id));
//     }
//   };

//   if (loading) return <div className="text-center mt-10">Loading...</div>;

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
//         <Users size={28} /> My Patients
//       </h1>

//       <button
//         className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-blue-700"
//         onClick={() => alert("Add Patient modal coming soon!")}
//       >
//         <Plus size={16} /> Add Patient
//       </button>

//       <div className="overflow-x-auto bg-white rounded-xl shadow-md">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Age</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {patients.length === 0 ? (
//               <tr>
//                 <td colSpan={5} className="text-center py-6 text-gray-500">
//                   No patients found.
//                 </td>
//               </tr>
//             ) : (
//               patients.map((p) => (
//                 <tr key={p.id} className="hover:bg-gray-50">
//                   <td className="px-6 py-3">{p.id}</td>
//                   <td className="px-6 py-3">{p.name}</td>
//                   <td className="px-6 py-3">{p.email}</td>
//                   <td className="px-6 py-3">{p.age}</td>
//                   <td className="px-6 py-3 space-x-2">
//                     <button
//                       className="text-red-600 hover:underline"
//                       onClick={() => deletePatient(p.id)}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../hooks/useAuth";
import { Users, Plus, ArrowLeft, Trash2 } from "lucide-react";

interface Patient {
  id: number;
  name: string;
  email: string;
  age: number;
}

export default function PatientsPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [patients, setPatients] = useState<Patient[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newPatient, setNewPatient] = useState({ name: "", email: "", age: "" });
  const [isReady, setIsReady] = useState(false);

  // ✅ Load from localStorage on first render
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("doctorPatients");
      if (stored) {
        setPatients(JSON.parse(stored));
      }
      setIsReady(true);
    }
  }, []);

  // ✅ Save to localStorage whenever patients change
  useEffect(() => {
    if (isReady) {
      localStorage.setItem("doctorPatients", JSON.stringify(patients));
    }
  }, [patients, isReady]);

  const addPatient = () => {
    if (!newPatient.name || !newPatient.email || !newPatient.age) {
      alert("Please fill all fields");
      return;
    }

    const newEntry = {
      id: Date.now(), // unique ID
      name: newPatient.name,
      email: newPatient.email,
      age: parseInt(newPatient.age),
    };

    setPatients((prev) => [...prev, newEntry]);
    setNewPatient({ name: "", email: "", age: "" });
    setShowModal(false);
  };

  const deletePatient = (id: number) => {
    if (confirm("Are you sure you want to delete this patient?")) {
      setPatients((prev) => prev.filter((p) => p.id !== id));
    }
  };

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

      <button
        onClick={() => setShowModal(true)}
        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-blue-700"
      >
        <Plus size={16} /> Add Patient
      </button>

      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">#</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Age</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {patients.length > 0 ? (
              patients.map((p, i) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3">{i + 1}</td>
                  <td className="px-6 py-3">{p.name}</td>
                  <td className="px-6 py-3">{p.email}</td>
                  <td className="px-6 py-3">{p.age}</td>
                  <td className="px-6 py-3">
                    <button
                      onClick={() => deletePatient(p.id)}
                      className="flex items-center gap-1 text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-6 text-gray-500">
                  No patients yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 📋 Add Patient Modal */}
      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4 text-gray-700">Add Patient</h2>

            <input
              type="text"
              placeholder="Name"
              value={newPatient.name}
              onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
              className="w-full p-2 border rounded-lg mb-3"
            />
            <input
              type="email"
              placeholder="Email"
              value={newPatient.email}
              onChange={(e) => setNewPatient({ ...newPatient, email: e.target.value })}
              className="w-full p-2 border rounded-lg mb-3"
            />
            <input
              type="number"
              placeholder="Age"
              value={newPatient.age}
              onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })}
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
                onClick={addPatient}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
