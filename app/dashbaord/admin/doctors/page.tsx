// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "../../../hooks/useAuth";
// import { getJSON, postJSON, patchJSON, deleteJSON, ApiResponse } from "../../../lib/api";
// import { Stethoscope, Plus, Pencil, Trash } from "lucide-react";

// interface Doctor {
//   _id: string;
//   name: string;
//   specialization: string;
//   email: string;
// }

// export default function DoctorsPage() {
//   const router = useRouter();
//   const { user, loading } = useAuth();

//   const [doctors, setDoctors] = useState<Doctor[]>([]);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [form, setForm] = useState({ name: "", specialization: "", email: "" });
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [editingId, setEditingId] = useState<string | null>(null);

//   // Redirect unauthorized users & fetch doctors
//   useEffect(() => {
//     if (!loading) {
//       if (!user) return router.push("/login");
//       if (user.role !== "admin") return router.push("/unauthorized");
//       fetchDoctors();
//     }
//   }, [user, loading]);

//   // Fetch all doctors
//   async function fetchDoctors() {
//     try {
//       const data: ApiResponse<Doctor[]> = await getJSON("/api/doctors");
//       setDoctors(data.doctors ?? []);
//     } catch (err) {
//       console.error("Failed to fetch doctors:", err);
//     }
//   }

//   // Handle input change
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   // Handle form submit
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setError(null);

//     try {
//       let data: { doctor?: Doctor };

//       if (editingId) {
//         // Edit existing doctor
//         data = await patchJSON(`/api/doctors/${editingId}`, form);
//         if (data.doctor) {
//           setDoctors(prev =>
//             prev.map(d => (d._id === editingId ? data.doctor! : d))
//           );
//         }
//       } else {
//         // Add new doctor
//         data = await postJSON("/api/doctors", form);
//         if (data.doctor) {
//           setDoctors(prev => [...prev, data.doctor]);
//         }
//       }

//       // Reset form & modal
//       setModalOpen(false);
//       setForm({ name: "", specialization: "", email: "" });
//       setEditingId(null);
//     } catch (err: any) {
//       setError(err.message || "Failed to save doctor");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Open modal to edit
//   const handleEdit = (doctor: Doctor) => {
//     setForm({ name: doctor.name, specialization: doctor.specialization, email: doctor.email });
//     setEditingId(doctor._id);
//     setModalOpen(true);
//   };

//   // Delete a doctor
//   const handleDelete = async (id: string) => {
//     if (!confirm("Are you sure you want to delete this doctor?")) return;
//     try {
//       await deleteJSON(`/api/doctors/${id}`);
//       setDoctors(prev => prev.filter(d => d._id !== id));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   if (loading) return <div className="text-center mt-10">Loading...</div>;

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* Back Button */}
//       <button
//         onClick={() => router.back()}
//         className="mb-4 px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800 transition"
//       >
//         ← Back
//       </button>

//       <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
//         <Stethoscope size={28} /> Doctors
//       </h1>

//       <button
//         onClick={() => setModalOpen(true)}
//         className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-blue-700"
//       >
//         <Plus size={16} /> Add Doctor
//       </button>

//       {/* Doctors Table */}
//       <div className="overflow-x-auto bg-white rounded-xl shadow-md">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-6 py-3 text-left font-semibold">ID</th>
//               <th className="px-6 py-3 text-left font-semibold">Name</th>
//               <th className="px-6 py-3 text-left font-semibold">Specialization</th>
//               <th className="px-6 py-3 text-left font-semibold">Email</th>
//               <th className="px-6 py-3 text-left font-semibold">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {doctors.map(d => (
//               <tr key={d._id} className="hover:bg-gray-50">
//                 <td className="px-6 py-3">{d._id}</td>
//                 <td className="px-6 py-3">{d.name}</td>
//                 <td className="px-6 py-3">{d.specialization}</td>
//                 <td className="px-6 py-3">{d.email}</td>
//                 <td className="px-6 py-3 space-x-2">
//                   <button className="text-blue-600 hover:underline flex items-center gap-1" onClick={() => handleEdit(d)}>
//                     <Pencil size={14} /> Edit
//                   </button>
//                   <button className="text-red-600 hover:underline flex items-center gap-1" onClick={() => handleDelete(d._id)}>
//                     <Trash size={14} /> Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Modal Form */}
//       {modalOpen && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg">
//             <h3 className="text-xl font-bold mb-4">{editingId ? "Edit Doctor" : "Add Doctor"}</h3>
//             <form onSubmit={handleSubmit} className="grid gap-3">
//               <input
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 placeholder="Full Name"
//                 required
//                 className="border border-gray-200 rounded-lg px-3 py-2"
//               />
//               <input
//                 name="specialization"
//                 value={form.specialization}
//                 onChange={handleChange}
//                 placeholder="Specialization"
//                 required
//                 className="border border-gray-200 rounded-lg px-3 py-2"
//               />
//               <input
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 placeholder="Email"
//                 type="email"
//                 required
//                 className="border border-gray-200 rounded-lg px-3 py-2"
//               />
//               {error && <p className="text-red-600">{error}</p>}
//               <div className="flex justify-end gap-2 mt-2">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setModalOpen(false);
//                     setEditingId(null);
//                     setForm({ name: "", specialization: "", email: "" });
//                   }}
//                   className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
//                 >
//                   {submitting ? "Saving..." : "Save"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../hooks/useAuth";
import { getJSON, postJSON, patchJSON, deleteJSON, ApiResponse } from "../../../lib/api";
import { Stethoscope, Plus, Pencil, Trash } from "lucide-react";

interface Doctor {
    _id: string;
    name: string;
    specialization: string;
    email: string;
}

export default function DoctorsPage() {
    const router = useRouter();
    const { user, loading } = useAuth();

    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [form, setForm] = useState({ name: "", specialization: "", email: "" });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [editingId, setEditingId] = useState<string | null>(null);

    // Redirect unauthorized users & fetch doctors
    useEffect(() => {
        if (!loading) {
            if (!user) return router.push("/login");
            if (user.role !== "admin") return router.push("/unauthorized");
            fetchDoctors();
        }
    }, [user, loading]);

    //   // Fetch all doctors
    //   async function fetchDoctors() {
    //     try {
    //       const data: ApiResponse<Doctor[]> = await getJSON("/api/doctors");
    //       setDoctors(data.doctors ?? []);
    //     } catch (err) {
    //       console.error("Failed to fetch doctors:", err);
    //     }
    //   }
    // Fetch all doctors
    async function fetchDoctors() {
        try {
            const data: ApiResponse<Doctor> = await getJSON("/api/doctors");
            setDoctors(data.doctors ?? []);
        } catch (err) {
            console.error("Failed to fetch doctors:", err);
        }
    }

    // Handle input change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    // Handle form submit
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);

        try {
            let data: { doctor?: Doctor };

            if (editingId) {
                // Edit existing doctor
                data = await patchJSON(`/api/doctors/${editingId}`, form);

                // Only update if data.doctor exists
                if (data.doctor) {
                    setDoctors(prev =>
                        prev.map(d => (d._id === editingId ? data.doctor! : d))
                    );
                }
            } else {
                // Add new doctor
                data = await postJSON("/api/doctors", form);

                if (!data.doctor) throw new Error("Doctor not returned from API");

                setDoctors(prev =>
                    prev.map(d => (d._id === editingId ? data.doctor! : d))
                );

            }


            // Reset form & modal
            setModalOpen(false);
            setForm({ name: "", specialization: "", email: "" });
            setEditingId(null);
        } catch (err: any) {
            setError(err.message || "Failed to save doctor");
        } finally {
            setSubmitting(false);
        }
    };

    // Open modal to edit
    const handleEdit = (doctor: Doctor) => {
        setForm({ name: doctor.name, specialization: doctor.specialization, email: doctor.email });
        setEditingId(doctor._id);
        setModalOpen(true);
    };

    // Delete a doctor
    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this doctor?")) return;
        try {
            await deleteJSON(`/api/doctors/${id}`);
            setDoctors(prev => prev.filter(d => d._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="text-center mt-10">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            {/* Back Button */}
            <button
                onClick={() => router.back()}
                className="mb-4 px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800 transition"
            >
                ← Back
            </button>

            <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
                <Stethoscope size={28} /> Doctors
            </h1>

            <button
                onClick={() => setModalOpen(true)}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-blue-700"
            >
                <Plus size={16} /> Add Doctor
            </button>

            {/* Doctors Table */}
            <div className="overflow-x-auto bg-white rounded-xl shadow-md">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-6 py-3 text-left font-semibold">ID</th>
                            <th className="px-6 py-3 text-left font-semibold">Name</th>
                            <th className="px-6 py-3 text-left font-semibold">Specialization</th>
                            <th className="px-6 py-3 text-left font-semibold">Email</th>
                            <th className="px-6 py-3 text-left font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {doctors.map(d => (
                            <tr key={d._id} className="hover:bg-gray-50">
                                <td className="px-6 py-3">{d._id}</td>
                                <td className="px-6 py-3">{d.name}</td>
                                <td className="px-6 py-3">{d.specialization}</td>
                                <td className="px-6 py-3">{d.email}</td>
                                <td className="px-6 py-3 space-x-2">
                                    <button className="text-blue-600 hover:underline flex items-center gap-1" onClick={() => handleEdit(d)}>
                                        <Pencil size={14} /> Edit
                                    </button>
                                    <button className="text-red-600 hover:underline flex items-center gap-1" onClick={() => handleDelete(d._id)}>
                                        <Trash size={14} /> Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal Form */}
            {modalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg">
                        <h3 className="text-xl font-bold mb-4">{editingId ? "Edit Doctor" : "Add Doctor"}</h3>
                        <form onSubmit={handleSubmit} className="grid gap-3">
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Full Name"
                                required
                                className="border border-gray-200 rounded-lg px-3 py-2"
                            />
                            <input
                                name="specialization"
                                value={form.specialization}
                                onChange={handleChange}
                                placeholder="Specialization"
                                required
                                className="border border-gray-200 rounded-lg px-3 py-2"
                            />
                            <input
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Email"
                                type="email"
                                required
                                className="border border-gray-200 rounded-lg px-3 py-2"
                            />
                            {error && <p className="text-red-600">{error}</p>}
                            <div className="flex justify-end gap-2 mt-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setModalOpen(false);
                                        setEditingId(null);
                                        setForm({ name: "", specialization: "", email: "" });
                                    }}
                                    className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                                >
                                    {submitting ? "Saving..." : "Save"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
