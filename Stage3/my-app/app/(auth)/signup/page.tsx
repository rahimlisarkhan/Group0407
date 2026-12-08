import type { Metadata } from "next";
import AuthCard from "@/features/auth/components/AuthCard";
import SignupForm from "@/features/auth/components/SignupForm";

export const metadata: Metadata = {
  title: "Sign up",
};

export default function SignupPage() {
  return (
    <AuthCard
      title="Hesab yarat"
      description="Bir neçə saniyəyə qeydiyyatdan keç"
      footerText="Artıq hesabın var?"
      footerLinkText="Daxil ol"
      footerHref="/login"
    >
      <SignupForm />
    </AuthCard>
  );
}
