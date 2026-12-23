export function StatsCard({ icon, title, value, bg }) {
    const Icon = icon;
    return (<div className="flex items-center gap-2 p-4 rounded-lg shadow-md bg-card-dark border border-border-dark">
      <div className={`p-4 rounded ${bg}`}>
        <Icon size={25}/>
      </div>

      <div>
        <p className="text-sm text-primary mb-1">{title}</p>
        <span className="text-secondary font-semibold text-lg">{value}</span>
      </div>
    </div>);
}
