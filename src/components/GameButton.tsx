import type { ButtonHTMLAttributes, ReactNode } from "react";

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "cyan" | "ghost" | "danger";
}

export function GameButton({
  children,
  variant = "primary",
  className = "",
  ...props
}: GameButtonProps) {
  const styles = {
    primary: "bg-purple text-white hover:bg-[#9b8dcc]",
    cyan: "bg-cyan text-deep hover:brightness-110",
    ghost: "bg-white/8 text-pale hover:bg-white/14",
    danger: "bg-transparent text-slate hover:text-white",
  }[variant];

  return (
    <button
      className={`pressable inline-flex min-h-12 items-center justify-center rounded-2xl px-5 py-3 text-[18px] font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
