"use client";

import Link from "next/link";
import Button from "../../ui/buttons/button";

export default function ForgotPasswordForm() {
  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
        <input
          type="email"
          placeholder="you@example.com"
          className="w-full px-3 py-2.5 text-black border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
          required
        />
      </div>

      {/* Reusing our custom UI Button Atom */}
      <Button type="submit" variant="primary" fullWidth>
        Send Reset Link
      </Button>

      <div className="text-center mt-4">
        <Link
          href="/login"
          className="inline-flex items-center text-xs font-semibold text-gray-500 hover:text-blue-600 transition-colors"
        >
          &larr; Back to Sign In
        </Link>
      </div>
    </form>
  );
}
