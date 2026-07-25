interface StatCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  sublabel?: string;
  valueClassName?: string;
  labelClassName?: string;
  sublabelClassName?: string;
}

/**
 * Static stat display. Renders the REAL number in the server HTML so search
 * engines and AI crawlers always read the true value (e.g. 36,581), never "0".
 * No count-up animation on purpose: the animated version rendered 0 until it
 * scrolled into view, which meant bots and AI answer engines saw 0 for every
 * proof stat — our whole "we publish real numbers" differentiator, invisible.
 */
export default function StatCounter({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  label,
  sublabel,
  valueClassName = "text-beast-yellow",
  labelClassName = "text-gray-400",
  sublabelClassName = "text-gray-600",
}: StatCounterProps) {
  const formatted = value.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <div className="flex flex-col items-center text-center px-6">
      <div className={`font-display text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-wide leading-none ${valueClassName}`}>
        {prefix}
        {formatted}
        {suffix}
      </div>
      <div className={`font-body text-xs font-semibold tracking-widest uppercase mt-2 ${labelClassName}`}>
        {label}
      </div>
      {sublabel && (
        <div className={`font-body text-xs mt-1 ${sublabelClassName}`}>{sublabel}</div>
      )}
    </div>
  );
}
