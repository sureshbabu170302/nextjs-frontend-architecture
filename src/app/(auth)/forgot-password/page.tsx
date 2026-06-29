import AuthCard from "@/components/common/auth-card";
import ForgotPasswordForm from "@/components/features/auth/forgot-password/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    /* We consume the Common Layout wrapper and embed the Feature Form inside it */
    <AuthCard
      icon="🔑"
      title="Forgot Password?"
      subtitle="No worries, enter your email below and we'll send you a recovery link."
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}
