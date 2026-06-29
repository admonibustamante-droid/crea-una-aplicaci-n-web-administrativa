import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  children: ReactNode;
};

export function LoadingButton({ loading, children, className = "", disabled, ...props }: Props) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`min-h-12 rounded-lg px-4 font-black uppercase transition disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {loading ? "Procesando..." : children}
    </button>
  );
}
