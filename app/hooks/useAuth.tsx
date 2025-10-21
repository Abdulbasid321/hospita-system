// app/hooks/useAuth.tsx
"use client";
import { useEffect, useState } from "react";
import { getJSON } from "../lib/api";

export function useAuth() {
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getJSON("/api/auth/me");
        setUser(data.user || null);
      } catch (e) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { user, loading };
}
