// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "../../../hooks/useAuth";
// import { ClipboardList, ArrowLeft } from "lucide-react";

// export default function PatientRecords() {
//   const router = useRouter();
//   const { user, loading } = useAuth();

//   const [records] = useState([
//     { id: 1, doctor: "Dr. Smith", date: "2025-10-20", description: "Regular Checkup" },
//     { id: 2, doctor: "Dr. Emma", date: "2025-10-21", description: "Blood Test" },
//     { id: 3, doctor: "Dr. Adams", date: "2025-10-22", description: "X-Ray" },
//   ]);

//   useEffect(() => {
//     if (!loading) {
//       if (!user) return router.push("/login");
//       if (user.role !== "patient") return router.push("/unauthorized");
//     }
//   }, [user, loading]);

//   if (loading) return <div className="text-center mt-10">Loading...</div>;

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <button
//         onClick={() => router.push("/dashbaord/patient")}
//         className="flex items-center gap-2 mb-6 text-gray-700 hover:text-gray-900 font-medium"
//       >
//         <ArrowLeft size={20} /> Back to Dashboard
//       </button>

//       <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
//         <ClipboardList size={28} /> My Records
//       </h1>

//       <div className="overflow-x-auto bg-white rounded-xl shadow-md">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Doctor</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
//               <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {records.map((r) => (
//               <tr key={r.id} className="hover:bg-gray-50">
//                 <td className="px-6 py-3">{r.id}</td>
//                 <td className="px-6 py-3">{r.doctor}</td>
//                 <td className="px-6 py-3">{r.date}</td>
//                 <td className="px-6 py-3">{r.description}</td>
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
import { ClipboardList, ArrowLeft } from "lucide-react";

interface Record {
  id: number;
  patient: string;
  date: string;
  description: string;
}

export default function PatientRecords() {
  const router = useRouter();
  const [records, setRecords] = useState<Record[]>([]);
  const [isReady, setIsReady] = useState(false);

  // ✅ Load from same localStorage key used by doctor
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("doctorRecords");
      if (stored) {
        setRecords(JSON.parse(stored));
      } else {
        localStorage.setItem("doctorRecords", JSON.stringify([]));
        setRecords([]);
      }
      setIsReady(true);

      // 👀 Listen for real-time updates (doctor adds/deletes)
      const handleStorageChange = () => {
        const updated = localStorage.getItem("doctorRecords");
        if (updated) setRecords(JSON.parse(updated));
      };
      window.addEventListener("storage", handleStorageChange);

      return () => window.removeEventListener("storage", handleStorageChange);
    }
  }, []);

  if (!isReady) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500">
        Loading records...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* 🔙 Back Button */}
      <button
        onClick={() => router.push("/dashbaord/patient")}
        className="flex items-center gap-2 mb-6 text-gray-700 hover:text-gray-900 font-medium"
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      {/* 🩺 Header */}
      <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
        <ClipboardList size={28} /> My Medical Records
      </h1>

      {/* 📋 Records Table */}
      {records.length > 0 ? (
        <div className="overflow-x-auto bg-white rounded-xl shadow-md">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">#</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Patient</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Description
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {records.map((r, i) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3">{i + 1}</td>
                  <td className="px-6 py-3">{r.patient}</td>
                  <td className="px-6 py-3">
                    {new Date(r.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-3">{r.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-10">No medical records found.</p>
      )}
    </div>
  );
}
