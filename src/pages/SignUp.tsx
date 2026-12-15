import { AuthForm } from "@/components/AuthForm";
import { PageMeta } from "@/components/PageMeta";

export default function SignUpPage() {
  return (
    <>
      <PageMeta
        title="Sign up — Video Speed Reader"
        description="Create a Video Speed Reader account with your email and a password."
        social={{
          title: "Sign up — Video Speed Reader",
          description: "Create a Video Speed Reader account with your email and a password.",
        }}
      />
      <AuthForm mode="signup" />
    </>
  );
}
