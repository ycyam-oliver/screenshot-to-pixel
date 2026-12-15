import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Languages, Timer, type LucideIcon } from "lucide-react";

import { FadeIn } from "@/components/FadeIn";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { useAuthUser } from "@/hooks/useAuthUser";

const DESCRIPTION = "Upload your video, get a clean transcript in three minutes.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Video Speed Reader — 上傳影片，三分鐘內拿到逐字稿" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Video Speed Reader" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

interface Feature {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  body: string;
}

const FEATURES: Feature[] = [
  {
    icon: Languages,
    title: "高準確度逐字稿",
    subtitle: "High-accuracy transcripts",
    body: "Powered by OpenAI Whisper, with support for Chinese and English.",
  },
  {
    icon: Timer,
    title: "三分鐘交付",
    subtitle: "Three-minute turnaround",
    body: "Processed in the background — you get an email when it's ready.",
  },
  {
    icon: BadgeCheck,
    title: "可商用授權",
    subtitle: "Commercial-use ready",
    body: "You own the output. Use it however you like.",
  },
];

function Index() {
  const user = useAuthUser();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-6">
          <Logo />
          <Button asChild size="sm" className="shadow-glow">
            {user ? <Link to="/app">Open app</Link> : <Link to="/auth">Sign in / 登入</Link>}
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-gradient-hero" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl animate-fade-up px-4 py-24 text-center sm:px-6 sm:py-36">
            <p className="mx-auto inline-flex rounded-full border border-border bg-card px-3 py-1 text-xs font-medium tracking-wide text-primary-glow">
              For creators, educators and engineers
            </p>
            <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-gradient-primary sm:text-7xl">
              Video Speed Reader
            </h1>
            <p className="mt-6 text-2xl font-semibold text-foreground sm:text-3xl">
              上傳影片，三分鐘內拿到逐字稿。
            </p>
            <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground sm:text-lg">
              Upload your video, get a clean transcript in three minutes.
            </p>
            {user === null ? (
              <div className="mt-10">
                <Button asChild size="lg" className="shadow-glow">
                  <Link to="/signup">Get started / 開始使用</Link>
                </Button>
              </div>
            ) : null}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 sm:pb-32" aria-labelledby="features">
          <FadeIn>
            <h2 id="features" className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
              Features / 功能特色
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {FEATURES.map((feature, index) => (
              <FadeIn key={feature.subtitle} delayMs={index * 120} className="h-full">
                <article className="h-full rounded-2xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/60 sm:p-8">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary-glow">
                    <feature.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-1 text-sm font-medium text-primary-glow">{feature.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-muted-foreground sm:px-6">
          © 2026 Video Speed Reader
        </div>
      </footer>
    </div>
  );
}
