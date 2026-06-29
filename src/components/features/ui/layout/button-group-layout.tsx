import { ReactNode } from "react";

interface ButtonGroupProps {
  children: ReactNode;
  align?: "left" | "center" | "right" | "between";
  className?: string;
}

export default function ButtonGroupLayout({
  children,
  align = "right",
  className = "",
}: ButtonGroupProps) {
  // Mapping our alignment choices to Tailwind flexbox rules
  const alignments = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
    between: "justify-between",
  };

  return (
    <div
      className={`flex flex-col sm:flex-row items-center gap-3 w-full ${alignments[align]} ${className}`}
    >
      {children}
    </div>
  );
}
