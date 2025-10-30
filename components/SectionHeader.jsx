"use client";
export default function SectionHeader({
  subtitle,
  title,
  description,
  icon,
  align = "center",
}) {
  return (
    <div
      className={`text-${align} mb-10 ${
        align === "center" ? "max-w-3xl mx-auto" : "max-w-3xl mx-auto"
      }`}
    >
      {/* Subtitle */}
      {subtitle && (
        <div
          className={`flex ${
            align === "center"
              ? "items-center justify-center"
              : "items-center justify-start"
          } mb-4`}
        >
          <div className="flex items-center gap-2 border-2 border-primary text-primary px-5 py-2 rounded-full bg-white shadow-sm hover:shadow-md transition">
            {icon && <span className="text-xl">{icon}</span>}
            <p className="uppercase tracking-[0.2em] text-sm font-semibold">
              {subtitle}
            </p>
          </div>
        </div>
      )}

      {/* Title */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-4 tracking-tight">
        {title}
      </h2>

      {/* Description */}
      {description && (
        <p className="text-lg text-gray-600 leading-relaxed">{description}</p>
      )}
      <div className="h-1 w-20 bg-primary mx-auto mt-4 rounded-full"></div>
    </div>
  );
}
