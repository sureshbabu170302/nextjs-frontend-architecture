import Link from "next/link";
import { PAGE_ROUTES } from "@/config/page-routes";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <Link href={PAGE_ROUTES.HOME} className="text-xl font-bold text-white tracking-tight">
          DevApp
        </Link>

        {/* Links */}
        <div className="flex gap-6 font-medium text-gray-600">
          <Link
            href={PAGE_ROUTES.HOME}
            className="text-white hover:text-gray-300 transition font-semibold"
          >
            Home
          </Link>
          <Link
            href={PAGE_ROUTES.ABOUT}
            className="text-white hover:text-gray-300 transition font-semibold"
          >
            About
          </Link>
          <Link
            href={PAGE_ROUTES.SERVICES}
            className="text-white hover:text-gray-300 transition font-semibold"
          >
            Services
          </Link>
        </div>
      </div>
    </nav>
  );
}
