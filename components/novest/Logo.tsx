import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "light" | "dark";
  iconOnly?: boolean;
  className?: string;
}

/**
 * Pictogramme : flèche ascendante en escalier (graphique boursier + "N").
 * Le corps est en brand, la pointe finale en action — la donnée devient décision.
 */
export function Logo({ variant = "dark", iconOnly = false, className }: LogoProps) {
  const bodyColor = variant === "light" ? "#FFFFFF" : "#1E3A8A";
  const wordColor = variant === "light" ? "#FFFFFF" : "#1E3A8A";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        viewBox="0 0 32 32"
        width="28"
        height="28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M4 26V19H9V26H4Z"
          fill={bodyColor}
        />
        <path
          d="M12 26V13H17V26H12Z"
          fill={bodyColor}
        />
        <path
          d="M20 26V8H25V26H20Z"
          fill={bodyColor}
          opacity={variant === "light" ? 0.9 : 1}
        />
        <path
          d="M20.5 9L27 3M27 3H21.5M27 3V8.5"
          stroke="#F6A500"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {!iconOnly && (
        <span
          className="font-bold text-xl tracking-tight"
          style={{ color: wordColor }}
        >
          Novest
        </span>
      )}
    </div>
  );
}
