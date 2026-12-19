import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

interface SalesData {
  date: string;
  sales: number;
  profit: number;
}

type Period = "7 days" | "30 days" | "12 months";

// Last 7 days
const weeklyData: SalesData[] = [
  { date: "Mon", sales: 180000, profit: 45000 },
  { date: "Tue", sales: 240000, profit: 65000 },
  { date: "Wed", sales: 210000, profit: 52000 },
  { date: "Thu", sales: 310000, profit: 85000 },
  { date: "Fri", sales: 270000, profit: 70000 },
  { date: "Sat", sales: 390000, profit: 110000 },
  { date: "Sun", sales: 350000, profit: 95000 },
];

// Last 30 days
const monthlyData: SalesData[] = [
  { date: "1", sales: 120000, profit: 35000 },
  { date: "5", sales: 180000, profit: 50000 },
  { date: "10", sales: 250000, profit: 75000 },
  { date: "15", sales: 310000, profit: 90000 },
  { date: "20", sales: 280000, profit: 80000 },
  { date: "25", sales: 420000, profit: 125000 },
  { date: "30", sales: 500000, profit: 150000 },
];

// Last 12 months
const yearlyData: SalesData[] = [
  { date: "Jan", sales: 450000, profit: 120000 },
  { date: "Feb", sales: 520000, profit: 150000 },
  { date: "Mar", sales: 480000, profit: 130000 },
  { date: "Apr", sales: 650000, profit: 180000 },
  { date: "May", sales: 720000, profit: 210000 },
  { date: "Jun", sales: 680000, profit: 190000 },
  { date: "Jul", sales: 850000, profit: 260000 },
  { date: "Aug", sales: 780000, profit: 230000 },
  { date: "Sep", sales: 920000, profit: 290000 },
  { date: "Oct", sales: 870000, profit: 250000 },
  { date: "Nov", sales: 1050000, profit: 320000 },
  { date: "Dec", sales: 1200000, profit: 380000 },
];

const formatCurrency = (value: number) => `₦${value.toLocaleString("en-NG")}`;

export function SalesProfitChart() {
  const [period, setPeriod] = useState<Period>("7 days");

  const chartData =
    period === "7 days"
      ? weeklyData
      : period === "30 days"
        ? monthlyData
        : yearlyData;

  return (
    <section className="rounded-2xl border border-border-dark bg-card-dark p-5 mt-12">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-primary">Sales & Profit</h2>
          <p className="text-sm text-secondary">Revenue and profit overview</p>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value as Period)}
          className="rounded-lg border border-border-dark bg-bg-dark px-3 py-2 text-sm text-secondary outline-none"
        >
          <option value="7 days">Last 7 days</option>
          <option value="30 days">Last 30 days</option>
          <option value="12 months">Last 12 months</option>
        </select>
      </div>

      {/* Chart */}
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
          >
            <defs>
              <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>

              <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#374151"
            />

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              tickFormatter={(value) => `₦${value / 1000}k`}
              width={75}
            />

            <Tooltip
              formatter={(value) => formatCurrency(Number(value))}
              contentStyle={{
                backgroundColor: "#1F2937",
                border: "1px solid #374151",
                borderRadius: "12px",
                color: "#fff",
              }}
            />

            <Legend />

            <Area
              type="monotone"
              dataKey="sales"
              name="Sales"
              stroke="#3B82F6"
              strokeWidth={3}
              fill="url(#salesGradient)"
            />

            <Area
              type="monotone"
              dataKey="profit"
              name="Profit"
              stroke="#10B981"
              strokeWidth={3}
              fill="url(#profitGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
