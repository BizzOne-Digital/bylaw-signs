export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}) {
  const alignClasses =
    align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignClasses}`}>
      {eyebrow && (
        <span
          className={`text-xs font-bold tracking-[0.2em] uppercase ${
            light ? "text-white/80" : "text-red"
          }`}
        >
          {eyebrow}
        </span>
      )}
      {title && (
        <h2
          className={`text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight ${
            light ? "text-white" : "text-navy"
          }`}
        >
          {title}
        </h2>
      )}
      <span className="block h-1 w-14 bg-red rounded-full" />
      {description && (
        <p className={`text-base leading-relaxed ${light ? "text-white/80" : "text-text/70"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
