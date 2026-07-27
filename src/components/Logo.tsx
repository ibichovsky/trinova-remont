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
        viewBox="0 0 118 104"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          className="logo__gold"
          d="M9 41H53V51H37V99H25V51H9V41Z"
        />
        <path
          className="logo__gold"
          d="M48 99V43H59L97 80V47H109V102L60 58V99H48Z"
        />
        <path
          className="logo__gold"
          d="M35 33L64 5L115 55H98L64 20L49 33H35Z"
        />
        <path
          className="logo__window"
          d="M70 42H77V49H70V42ZM81 42H88V49H81V42ZM70 53H77V60H70V53ZM81 53H88V60H81V53Z"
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
