import { ResponsiveContainer, PieChart, Pie, Tooltip } from "recharts";
import type { PieSectorShapeProps } from "recharts";

interface OrderStatus {
  status: string;
  count: number;
  color: string;
}

interface OrderStatusChartProps {
  data?: OrderStatus[];
}

const defaultData: OrderStatus[] = [
  { status: "Completed", count: 540, color: "#16A34A" },
  { status: "Pending", count: 120, color: "#EAB308" },
  { status: "Processing", count: 85, color: "#3B82F6" },
  { status: "Cancelled", count: 55, color: "#F97316" },
  { status: "Failed", count: 30, color: "#EF4444" },
];

export function OrderStatusChart({
  data = defaultData,
}: OrderStatusChartProps) {
  const totalOrders = data.reduce((total, item) => total + item.count, 0);

  const chartData = data.map((item) => ({
    ...item,
    value: item.count,
  }));

  return (
    <section className="rounded-2xl border border-border-dark bg-card-dark p-5">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-primary">
          Order Status Breakdown
        </h2>

        <p className="text-sm text-secondary">Overview of customer orders</p>
      </div>

      {/* Donut Chart */}
      <div className="relative h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="status"
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={3}
              stroke="none"
              shape={(props: PieSectorShapeProps) => {
                const {
                  cx,
                  cy,
                  innerRadius,
                  outerRadius,
                  startAngle,
                  endAngle,
                  payload,
                } = props;

                const polarToCartesian = (
                  x: number,
                  y: number,
                  radius: number,
                  angle: number,
                ) => {
                  const radians = (angle * Math.PI) / 180;

                  return {
                    x: x + radius * Math.cos(-radians),
                    y: y + radius * Math.sin(-radians),
                  };
                };

                const startOuter = polarToCartesian(
                  cx,
                  cy,
                  outerRadius,
                  startAngle,
                );

                const endOuter = polarToCartesian(
                  cx,
                  cy,
                  outerRadius,
                  endAngle,
                );

                const startInner = polarToCartesian(
                  cx,
                  cy,
                  innerRadius,
                  startAngle,
                );

                const endInner = polarToCartesian(
                  cx,
                  cy,
                  innerRadius,
                  endAngle,
                );

                const largeArc = Math.abs(endAngle - startAngle) > 180 ? 1 : 0;

                const path = [
                  `M ${startOuter.x} ${startOuter.y}`,
                  `A ${outerRadius} ${outerRadius} 0 ${largeArc} 0 ${endOuter.x} ${endOuter.y}`,
                  `L ${endInner.x} ${endInner.y}`,
                  `A ${innerRadius} ${innerRadius} 0 ${largeArc} 1 ${startInner.x} ${startInner.y}`,
                  "Z",
                ].join(" ");

                const segment = payload as OrderStatus;
                return <path d={path} fill={segment.color} stroke="none" />;
              }}
            />

            <Tooltip
              formatter={(value, name) => [`${value} orders`, name]}
              contentStyle={{
                backgroundColor: "#1F2937",
                border: "1px solid #374151",
                borderRadius: "12px",
                color: "#fff",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center content */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-primary">
            {totalOrders.toLocaleString()}
          </span>

          <span className="text-sm text-secondary">Total Orders</span>
        </div>
      </div>

      {/* Custom Legend */}
      <div className="mt-5 space-y-4">
        {data.map((item) => {
          const percentage =
            totalOrders > 0
              ? ((item.count / totalOrders) * 100).toFixed(1)
              : "0.0";

          return (
            <div
              key={item.status}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{
                    backgroundColor: item.color,
                  }}
                />

                <span className="text-sm text-secondary">{item.status}</span>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-primary">
                  {item.count.toLocaleString()}
                </span>

                <span className="w-12 text-right text-xs text-secondary">
                  {percentage}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
