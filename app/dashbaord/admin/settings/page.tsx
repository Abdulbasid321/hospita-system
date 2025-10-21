"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../hooks/useAuth";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
    //   if (!user) return router.push("/login");
    //   if (user.role !== "admin") return router.push("/unauthorized");
    }
  }, [user, loading]);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-gray-700 mb-6 flex items-center gap-2">
        <Settings size={28} /> Settings
      </h1>

      <div className="bg-white rounded-xl shadow-md p-6 space-y-6">
        <div>
          <h2 className="text-lg font-semibold mb-2">Profile Settings</h2>
          <p className="text-gray-600">Update your profile information here.</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">Security</h2>
          <p className="text-gray-600">Change your password or manage two-factor authentication.</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">Notifications</h2>
          <p className="text-gray-600">Manage email or SMS notifications.</p>
        </div>
      </div>
    </div>
  );
}
