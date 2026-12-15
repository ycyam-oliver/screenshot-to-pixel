import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation, useOutletContext } from "react-router";
import type { User } from "@supabase/supabase-js";

import { useAuthUser } from "@/hooks/useAuthUser";
import { supabase } from "@/integrations/supabase/client";

interface AuthContext {
  user: User;
}

/**
 * Gate for signed-in pages. Verifies the session with Supabase on every navigation and whenever
 * the auth state changes; sends signed-out visitors to /auth.
 */
export function RequireAuth() {
  const authUser = useAuthUser();
  const { pathname } = useLocation();
  const [state, setState] = useState<
    { status: "loading" } | { status: "ready"; user: User | null }
  >({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    void supabase.auth.getUser().then(({ data }) => {
      if (!cancelled) setState({ status: "ready", user: data.user ?? null });
    });
    return () => {
      cancelled = true;
    };
  }, [authUser, pathname]);

  if (state.status === "loading") return null;
  if (!state.user) return <Navigate to="/auth" replace />;
  return <Outlet context={{ user: state.user } satisfies AuthContext} />;
}

/** The signed-in user, for pages rendered inside <RequireAuth />. */
export function useAuthContext(): AuthContext {
  return useOutletContext<AuthContext>();
}
