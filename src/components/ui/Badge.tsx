import clsx from "clsx";

const variants = {
  primary: "bg-primary text-white",
  secondary: "bg-secondary text-white",
  success: "bg-emerald-500 text-white",
  warning: "bg-amber-500 text-white",
  outline: "border border-border text-muted",
  rent: "bg-blue-500 text-white",
  buy: "bg-emerald-500 text-white",
  commercial: "bg-purple-500 text-white",
};

export default function Badge({
  children,
  variant = "primary",
  className,
}: {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
