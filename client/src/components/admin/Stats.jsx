import { StatsCard } from "./StatsCard";
export function Stats({ statsDatas }) {
    return (<section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statsDatas.map((statData, index) => (<StatsCard key={index} icon={statData.icon} title={statData.title} value={statData.value} bg={statData.bg}/>))}
    </section>);
}
