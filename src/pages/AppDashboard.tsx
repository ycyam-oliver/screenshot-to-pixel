import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { Logo } from "@/components/Logo";
import { PageMeta } from "@/components/PageMeta";
import { useAuthContext } from "@/components/RequireAuth";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export default function AppDashboard() {
  const { user } = useAuthContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate("/auth", { replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col">
      <PageMeta
        title="Dashboard — Video Speed Reader"
        description="Your Video Speed Reader dashboard."
        noindex
      />
      <header className="border-b border-border">
        <div className="mx-auto grid h-16 max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-6">
          <Logo />
          <Button variant="outline" size="sm" onClick={handleSignOut}>
            Sign out
          </Button>
        </div>
      </header>

      <main className="relative flex flex-1 items-center justify-center px-4 py-16">
        <div className="pointer-events-none absolute inset-0 bg-gradient-hero" aria-hidden="true" />
        <div className="relative w-full max-w-xl animate-fade-up rounded-2xl border border-border bg-card p-8 text-center sm:p-12">
          <h1 className="text-2xl font-semibold tracking-tight break-words sm:text-3xl">
            Hi {user.email}
          </h1>
          <p className="mt-4 text-muted-foreground">
            Your dashboard is coming soon. Upload functionality will be added in the next milestone.
          </p>
        </div>
      </main>
    </div>
  );
}
