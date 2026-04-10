import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ActionButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
}

const variantClassNames = {
  primary: "bg-slate-950 text-white hover:bg-black",
  secondary:
    "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50",
  ghost: "bg-transparent text-slate-700 hover:bg-slate-100"
};

export function ActionButton({
  children,
  href = "#",
  variant = "primary"
}: ActionButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition",
        variantClassNames[variant]
      )}
    >
      {children}
    </Link>
  );
}
