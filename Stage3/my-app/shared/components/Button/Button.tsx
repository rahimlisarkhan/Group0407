import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Button.module.css";

type Props = {
  children: ReactNode;
  href?: string;
  type?: "button" | "submit";
  variant?: "primary" | "secondary" | "light";
  fullWidth?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};

export default function Button({
  children,
  href,
  type = "button",
  variant = "primary",
  fullWidth = false,
  disabled = false,
  onClick,
}: Props) {
  const className = [
    styles.button,
    styles[variant],
    fullWidth && styles.fullWidth,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={className}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
