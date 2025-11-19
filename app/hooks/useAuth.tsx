// // app/hooks/useAuth.tsx
// "use client";
// import { useEffect, useState } from "react";
// import { getJSON } from "../lib/api";

// export function useAuth() {
//   const [user, setUser] = useState<any | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     (async () => {
//       try {
//         const data = await getJSON("/api/auth/me");
//         setUser(data.user || null);
//       } catch (e) {
//         setUser(null);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   return { user, loading };
// }



"use client";
import { useEffect, useState } from "react";

export function useAuth() {
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (err) {
        console.error("Error parsing user from localStorage", err);
      }
    }
    setLoading(false);
  }, []);

  // Save user to localStorage
  const saveUser = (userData: any) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return { user, loading, saveUser, logout };
}

// "use client";

// import { useEffect, useState } from "react";

// export function useAuthLocal() {
//   const [user, setUser] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     try {
//       const storedUser = localStorage.getItem("user");
//       if (storedUser) {
//         setUser(JSON.parse(storedUser));
//       }
//     } catch (e) {
//       console.error("Failed to load user", e);
//     }
//     setLoading(false);
//   }, []);

//   const logout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return { user, loading, logout };
// }
