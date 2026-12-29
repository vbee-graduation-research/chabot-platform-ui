export function PageHeading({
  children,
  subtitle,
}: {
  children: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="mb-4">
      <h2 className="text-sm font-semibold tracking-[-.01em] sm:text-base">
        {children}
      </h2>
      {subtitle && (
        <p className="mt-1 text-[11px] leading-5 text-cp-muted">{subtitle}</p>
      )}
    </div>
  );
}
