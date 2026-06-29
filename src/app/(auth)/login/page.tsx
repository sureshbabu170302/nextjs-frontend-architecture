import LoginForm from "@/components/features/auth/login/login-form";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div>
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
        <p className="text-sm text-gray-500 mt-1">Please enter your details to sign in</p>
      </div>

      {/* Form */}
      <LoginForm />

      {/* Footer Link */}
      <div className="text-center mt-6">
        <p className="text-xs text-gray-500">
          Don&apos;t have an account?{" "}
          <Link href="#" className="font-semibold text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
