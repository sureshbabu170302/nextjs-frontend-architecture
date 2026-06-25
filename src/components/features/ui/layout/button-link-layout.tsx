import Link from "next/link";
import { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
}

export default function ButtonLink({
  href,
  variant = "primary",
  fullWidth = false,
  children,
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`
        inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-medium tracking-wide shadow-sm transition-all duration-200 text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
        ${variant === "primary" ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {children}
    </Link>
  );
}
