import { AuthForm } from "@/components/AuthForm";
import { PageMeta } from "@/components/PageMeta";

export default function SignInPage() {
  return (
    <>
      <PageMeta
        title="Sign in — Video Speed Reader"
        description="Sign in to Video Speed Reader with your email and password."
        social={{
          title: "Sign in — Video Speed Reader",
          description: "Sign in to Video Speed Reader with your email and password.",
        }}
      />
      <AuthForm mode="signin" />
    </>
  );
}
