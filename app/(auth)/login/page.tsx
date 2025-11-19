// // app/login/page.tsx
// "use client";
// import { useRouter } from "next/navigation";
// import { useState } from "react";
// import { postJSON } from "../../lib/api";

// export default function LoginPage() {
//   const router = useRouter();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);
//     try {
//       const data = await postJSON("/api/auth/login", form);
//       // data.user.role exists, redirect based on role
//       if (data?.user?.role === "admin") router.push("/dashbaord/admin");
//       else if (data?.user?.role === "doctor") router.push("/dashbaord/doctor");
//       else router.push("/dashbaord/patient");
//     } catch (err: any) {
//       setError(err.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-sky-50 px-6">
//       <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white shadow-2xl rounded-2xl p-8">
//         {/* Left — Brand / illustration */}
//         <div className="hidden md:flex flex-col gap-6 items-start">
//           <h1 className="text-3xl font-bold text-sky-700">MedEase <span className="text-gray-800">HMS</span></h1>
//           <p className="text-gray-600">Secure access for admins, doctors and patients. Log in to manage appointments, records, and profiles.</p>
//           <div className="mt-auto">
//             <img src="/login-illustration.svg" alt="login" className="w-64" />
//           </div>
//         </div>

//         {/* Right — Form */}
//         <div>
//           <h2 className="text-2xl font-semibold mb-2">Welcome back</h2>
//           <p className="text-sm text-gray-500 mb-6">Sign in to continue to your dashboard</p>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             <label className="block">
//               <span className="text-sm font-medium text-gray-700">Email</span>
//               <input
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 required
//                 type="email"
//                 className="mt-1 block w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300"
//                 placeholder="you@hospital.com"
//               />
//             </label>

//             <label className="block">
//               <span className="text-sm font-medium text-gray-700">Password</span>
//               <input
//                 name="password"
//                 value={form.password}
//                 onChange={handleChange}
//                 required
//                 type="password"
//                 className="mt-1 block w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300"
//                 placeholder="••••••••"
//               />
//             </label>

//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-2">
//                 <input id="remember" type="checkbox" className="h-4 w-4" />
//                 <label htmlFor="remember" className="text-sm text-gray-600">Remember me</label>
//               </div>
//               <a href="#" className="text-sm text-sky-600 hover:underline">Forgot?</a>
//             </div>

//             <div>
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full rounded-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 transition"
//               >
//                 {loading ? "Signing in..." : "Sign in"}
//               </button>
//             </div>

//             {error && <p className="text-sm text-red-600">{error}</p>}
//           </form>

//           <p className="mt-6 text-sm text-gray-600">
//             New here? <a href="/register" className="text-sky-600 font-semibold">Create an account</a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const users = JSON.parse(localStorage.getItem("users") || "[]");

      const user = users.find(
        (u: any) => u.email === form.email && u.password === form.password
      );

      if (!user) throw new Error("Invalid email or password");

      // Save logged-in user
      localStorage.setItem("user", JSON.stringify(user));

      // Redirect
      if (user.role === "admin") router.push("/dashbaord/admin");
      else if (user.role === "doctor") router.push("/dashboard/doctor");
      else router.push("/dashbaord/patient");

    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-sky-50 px-6">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white shadow-2xl rounded-2xl p-8">

        <div>
          <h2 className="text-2xl font-semibold mb-2">Welcome back</h2>
          <p className="text-sm text-gray-500 mb-6">Sign in to continue</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Email</span>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                type="email"
                className="mt-1 block w-full border border-gray-200 rounded-lg px-4 py-2"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">Password</span>
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                type="password"
                className="mt-1 block w-full border border-gray-200 rounded-lg px-4 py-2"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

            {error && <p className="text-sm text-red-600">{error}</p>}
          </form>

          <p className="mt-6 text-sm text-gray-600">
            New here? <a href="/register" className="text-sky-600 font-semibold">Create an account</a>
          </p>
        </div>
      </div>
    </div>
  );
}
