import { useEffect, useState } from "react";
import { hasPermission, Permission, Role } from "@/lib/permissions";
import { fetchJson } from "@/lib/api";

type AuthMe = {
  user: {
    id: string;
    email: string;
    role: Role;
    name?: string | null;
    isActive?: boolean;
  } | null;
};

export function usePermissions() {
  const [role, setRole] = useState<Role>("AGENT");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const stored =
      typeof window !== "undefined"
        ? (localStorage.getItem("dms_role") as Role | null)
        : null;
    if (stored && !cancelled) {
      setRole(stored);
    }

    fetchJson<AuthMe>("/api/auth/me")
      .then((res) => {
        if (cancelled) return;
        if (res.user?.role) {
          setRole(res.user.role);
          if (typeof window !== "undefined") {
            localStorage.setItem("dms_role", res.user.role);
          }
        } else if (stored) {
          setRole(stored);
        }
      })
      .catch(() => {
        if (cancelled) return;
        if (stored) {
          setRole(stored);
        }
      })
      .finally(() => {
        if (cancelled) return;
        setReady(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    role,
    ready,
    can: (perm: Permission) => (ready ? hasPermission(role, perm) : false),
  };
}
