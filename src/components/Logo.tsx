import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5 font-semibold tracking-tight">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
        <svg viewBox="0 0 24 24" className="size-4 fill-primary-foreground" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
      <span className="truncate text-foreground">Video Speed Reader</span>
    </Link>
  );
}
