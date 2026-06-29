import Link from "next/link";
import { PAGE_ROUTES } from "@/config/page-routes";

export default function HomePage() {
  return (
    <div className="py-12 text-center max-w-2xl mx-auto">
      <h1 className="text-5xl font-black text-gray-900 leading-tight">Building Clean Web Apps</h1>
      <p className="text-lg text-gray-600 mt-4">
        Welcome to your architectural template. Everything here is running inside an isolated Route
        Group layout layer.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          href={PAGE_ROUTES.SERVICES}
          className="px-5 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-sm"
        >
          See What We Build
        </Link>
        <Link
          href={PAGE_ROUTES.ABOUT}
          className="px-5 py-3 bg-white border text-black border-gray-200 font-medium rounded-lg hover:bg-gray-50 transition"
        >
          Learn More
        </Link>
      </div>
    </div>
  );
}
