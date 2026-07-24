import { business } from "@/src/config/business";

type LogoProps = {
  variant?: "light" | "dark";
  compact?: boolean;
  withMark?: boolean;
  className?: string;
};

export function Logo({
  variant = "light",
  compact = false,
  withMark = true,
  className = "",
}: LogoProps) {
  return (
    <span
      className={`logo logo--${variant} ${compact ? "logo--compact" : ""} ${className}`}
      aria-label={`${business.name} — ${business.slogan}`}
    >
      {withMark && (
        <span className="logo__mark" aria-hidden="true">
          <span className="logo__roof" />
          <span className="logo__t" />
          <span className="logo__n" />
        </span>
      )}
      <span className="logo__word">{business.name}</span>
    </span>
  );
}
