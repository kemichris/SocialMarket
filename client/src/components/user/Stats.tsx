import { StatsCard } from "./StatsCard";

interface StatsProps {
  statsDatas: {
    title: string;
    value: string | number;
    icon: React.ElementType;
    bg: string;
  }[];
}

export function Stats({ statsDatas }: StatsProps) {
  return (
    <section className="grid grid-cols-1 gap-5 md:grid-cols-3" aria-label="Account statistics">
      {statsDatas.map((statData, index) => (
        <StatsCard
          key={index}
          icon={statData.icon}
          title={statData.title}
          value={statData.value}
          bg={statData.bg}
        />
      ))}
    </section>
  );
}
