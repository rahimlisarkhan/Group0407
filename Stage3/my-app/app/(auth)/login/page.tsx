import type { Metadata } from "next";
import AuthCard from "@/features/auth/components/AuthCard";
import LoginForm from "@/features/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "Daxil ol",
  description: "Hesabınıza daxil olun və sifarişlərinizi izləyin.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <AuthCard
      title="Xoş gəldin!"
      description="Hesabına daxil ol"
      footerText="Hesabın yoxdur?"
      footerLinkText="Qeydiyyatdan keç"
      footerHref="/signup"
    >
      <LoginForm />
    </AuthCard>
  );
}
