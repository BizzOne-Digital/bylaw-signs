import Link from "next/link";
import { ArrowRight } from "lucide-react";

const variants = {
  primary:
    "bg-red text-white hover:bg-[#d10c14] shadow-sm hover:shadow-md border border-red",
  secondary:
    "bg-transparent text-navy border border-navy hover:bg-navy hover:text-white",
  outlineWhite:
    "bg-transparent text-white border border-white/70 hover:bg-white hover:text-navy",
  navy: "bg-navy text-white hover:bg-royal border border-navy",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  showArrow = true,
  type = "button",
  onClick,
  disabled = false,
  ...rest
}) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-bold tracking-wide uppercase transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed ${variants[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} {...rest}>
      {content}
    </button>
  );
}
