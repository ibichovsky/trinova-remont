import { business } from "@/src/config/business";

type LogoProps = {
  variant?: "light" | "dark";
  mode?: "full" | "header" | "mobile" | "compact";
  className?: string;
};

export function Logo({
  variant = "light",
  mode = "full",
  className = "",
}: LogoProps) {
  const compact = mode === "compact";

  return (
    <span
      className={`logo logo--${variant} logo--${mode} ${className}`}
      aria-label={
        compact ? business.name : `${business.name} — ${business.slogan}`
      }
    >
      <svg
        className="logo__mark"
        viewBox="0 0 72 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          className="logo__copper"
          d="M7 27.5L36 5L65 27.5"
          pathLength="1"
        />
        <path className="logo__line" d="M15 29H38" pathLength="1" />
        <path className="logo__line" d="M26.5 29V59" pathLength="1" />
        <path className="logo__line" d="M42 59V29L59 59V29" pathLength="1" />
        <path
          className="logo__copper logo__copper--base"
          d="M7 59H65"
          pathLength="1"
        />
      </svg>

      {!compact && (
        <span className="logo__type">
          <span className="logo__word">{business.name}</span>
          {mode === "full" && (
            <span className="logo__tagline">{business.slogan}</span>
          )}
        </span>
      )}
    </span>
  );
}
