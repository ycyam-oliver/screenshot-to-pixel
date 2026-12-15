import { useQuery } from "@tanstack/react-query";
import type { User } from "@supabase/supabase-js";

import { supabase } from "@/integrations/supabase/client";

export const AUTH_USER_KEY = ["auth-user"] as const;

/** The signed-in user, or null. Undefined until the browser has read the session. */
export function useAuthUser(): User | null | undefined {
  const { data } = useQuery({
    queryKey: AUTH_USER_KEY,
    queryFn: async (): Promise<User | null> => {
      const { data: sessionData } = await supabase.auth.getSession();
      return sessionData.session?.user ?? null;
    },
    staleTime: Infinity,
  });
  return data;
}
