// app/register/page.tsx
"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { postJSON } from "../../lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "patient" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   setError(null);
  //   try {
  //     const data = await postJSON("/api/auth/register", form);
  //     // After register, backend already set cookie and returned user
  //     if (data?.user?.role === "admin") router.push("/dashbaord/admin");
  //     else if (data?.user?.role === "doctor") router.push("/dashbaord/doctor");
  //     else router.push("/dashbaord/patient");
  //   } catch (err: any) {
  //     setError(err.message || "Registration failed");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setError(null);

  try {
    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Check if email already exists
    if (users.some((u: any) => u.email === form.email)) {
      throw new Error("User with this email already exists");
    }

    // Add new user
    const newUser = { ...form, id: Date.now() }; // add an id
    users.push(newUser);

    // Save back to localStorage
    localStorage.setItem("users", JSON.stringify(users));

    // Also save currently logged-in user
    localStorage.setItem("user", JSON.stringify(newUser));

    // Redirect based on role
    if (newUser.role === "admin") router.push("/dashbaord/admin");
    else if (newUser.role === "doctor") router.push("/dashbaord/doctor");
    else router.push("/dashbaord/patient");
  } catch (err: any) {
    setError(err.message || "Registration failed");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-sky-50 px-6">
      <div className="max-w-3xl w-full bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-2xl font-semibold mb-4">Create an account</h2>
        <p className="text-sm text-gray-500 mb-6">Start using MedEase HMS — choose your role below.</p>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full name"
            required
            className="border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300"
          />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            type="email"
            placeholder="you@hospital.com"
            className="border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300"
          />
          <input
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            type="password"
            placeholder="Choose a password"
            className="border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300"
          />

          <label className="text-sm text-gray-700">Role</label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300"
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
            <option value="admin">Admin</option>
          </select>

          <button
            disabled={loading}
            className="mt-2 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3"
          >
            {loading ? "Creating..." : "Create account"}
          </button>

          {error && <p className="text-sm text-red-600">{error}</p>}
        </form>

        <p className="mt-4 text-sm text-gray-600">
          Already have an account? <a href="/login" className="text-sky-600 font-semibold">Sign in</a>
        </p>
      </div>
    </div>
  );
}