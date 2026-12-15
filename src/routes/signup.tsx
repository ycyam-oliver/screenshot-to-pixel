import { createFileRoute } from "@tanstack/react-router";

import { AuthForm } from "@/components/AuthForm";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — Video Speed Reader" },
      { name: "description", content: "Create a Video Speed Reader account with your email and a password." },
      { property: "og:title", content: "Sign up — Video Speed Reader" },
      { property: "og:description", content: "Create a Video Speed Reader account with your email and a password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignUpPage,
});

function SignUpPage() {
  return <AuthForm mode="signup" />;
}
