interface HeroProps {
  headline: string;
  subtitle: string;
  lede: string;
  counterValue: number;
  counterLabel: string;
}

export default function Hero({
  headline,
  subtitle,
  lede,
  counterValue,
  counterLabel,
}: HeroProps) {
  return (
    <header className="mb-20">
      <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-stone-900 leading-tight">
        {headline}
      </h1>
      <p className="mt-6 text-xl sm:text-2xl text-stone-600 font-light leading-relaxed max-w-2xl">
        {subtitle}
      </p>
      <div className="mt-12 flex flex-col items-start gap-4">
        <div className="flex items-baseline gap-2">
          <span className="text-8xl sm:text-9xl font-bold text-amber-700 tabular-nums">
            {counterValue}%
          </span>
        </div>
        <p className="text-sm uppercase tracking-widest text-stone-500 max-w-md">
          {counterLabel}
        </p>
      </div>
      <p className="mt-8 text-lg text-stone-700 leading-relaxed max-w-prose">
        {lede}
      </p>
    </header>
  );
}
