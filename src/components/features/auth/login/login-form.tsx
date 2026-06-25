"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PAGE_ROUTES } from "@/config/page-routes";

const LoginForm = () => {
  // 2. Initialize the router hook
  const router = useRouter();

  // 3. Create a submission handler function
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevents the browser from reloading the page

    // Inside a real application, you would run your authentication API calls here
    console.log("Logging in...");

    // 4. Redirect the user to the homepage
    router.push("/");
  };

  return (
    // 5. Attach the handler to the form's onSubmit event
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
        <input
          type="email"
          placeholder="you@example.com"
          className="w-full px-3 py-2 text-black border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          required
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <Link
            href={PAGE_ROUTES.FORGOT_PASSWORD}
            className="text-xs font-semibold text-blue-600 hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <input
          type="password"
          placeholder="••••••••"
          className="w-full px-3 py-2 text-black border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
      >
        Sign In
      </button>
    </form>
  );
};

export default LoginForm;
