interface StatsCardProps {
  icon: React.ElementType;
  title: string;
  value: string | number;
  bg: string;
}

export function StatsCard({ icon, title, value, bg }: StatsCardProps) {
  const Icon = icon;

  return (
    <div className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-border-dark/80 bg-linear-to-br from-card-dark via-card-dark to-[#18212d] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-0.5 hover:border-green/40 hover:shadow-[0_16px_36px_rgba(0,0,0,0.28)] sm:p-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/15 to-transparent" />
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-inner ring-1 ring-white/10 transition duration-300 group-hover:scale-105 ${bg}`}
      >
        <Icon size={23} className="text-white drop-shadow-sm" />
      </div>

      <div className="min-w-0">
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-light">
          {title}
        </p>
        <span className="text-xl font-extrabold tracking-tight text-primary ">
          {value}
        </span>
      </div>
    </div>
  );
}
