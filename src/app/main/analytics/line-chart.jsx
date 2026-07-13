import { useSearch } from "@/app/context/context";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Area,
  ResponsiveContainer,
  ComposedChart,
} from "recharts";

const data = [
  { month: 1, actual: 21, target: 16 },
  { month: 2, actual: 24, target: 19 },
  { month: 3, actual: 24, target: 19 },
  { month: 4, actual: 21, target: 16 },
  { month: 5, actual: 21, target: 16 },
  { month: 6, actual: 19, target: 14 },
  { month: 7, actual: 20, target: 15 },
  { month: 8, actual: 20, target: 15 },
  { month: 9, actual: 22, target: 17 },
  { month: 10, actual: 22, target: 17 },
  { month: 11, actual: 24, target: 19 },
  { month: 12, actual: 24, target: 19 },
  { month: 13, actual: 23, target: 18 },
  { month: 14, actual: 23, target: 18 },
  { month: 15, actual: 25, target: 20 },
  { month: 16, actual: 25, target: 20 },
  { month: 17, actual: 23, target: 18 },
  { month: 18, actual: 23, target: 18 },
  { month: 19, actual: 28, target: 22 },
  { month: 20, actual: 27, target: 22 },
  { month: 21, actual: 20, target: 18 },
  { month: 22, actual: 25, target: 20 },
  { month: 23, actual: 25, target: 20 },
  { month: 24, actual: 23, target: 18 },
  { month: 25, actual: 25, target: 20 },
  { month: 26, actual: 25, target: 20 },
  { month: 27, actual: 18, target: 22 },
  { month: 28, actual: 25, target: 20 },
  { month: 29, actual: 25, target: 20 },
  { month: 30, actual: 20, target: 24 },
];

export default function LineDahsedChart() {
  const { Theme } = useSearch();

  return (
    <div className="w-full p-5">
      <ResponsiveContainer width="100%" height={350} className="outline-none!">
        <ComposedChart data={data}>
          <defs>
            <linearGradient id="actualFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0000ff" stopOpacity="0.2" />
              <stop offset="75%" stopColor="#0000ff" stopOpacity="0" />
            </linearGradient>
          </defs>

          <defs>
            <linearGradient id="targetFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6a0dad" stopOpacity="0.2" />
              <stop offset="75%" stopColor="#6a0dad" stopOpacity="0" />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis
            dataKey="month"
            tick={{
              fill: Theme === "Dark" ? "#aab8c5" : "#4c4c5c",
              fontSize: 12,
              fontFamily: "var(--font-hanken)",
            }}
            tickLine={false}
            axisLine={{
              stroke: "#4c4c5c10",
              strokeWidth: 1,
            }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{
              fill: Theme === "Dark" ? "#aab8c5" : "#4c4c5c",
              fontSize: 12,
              fontFamily: "var(--font-hanken)",
            }}
          />
          <Tooltip />

          <Area
            type="monotone"
            fill="url(#actualFill)"
            fillOpacity={0.5}
            dataKey="target"
            stroke="none"
          />

          <Area
            type="monotone"
            fill="url(#targetFill)"
            fillOpacity={0.5}
            dataKey="actual"
            stroke="none"
          />

          {/* Normal Line */}
          <Line
            type="monotone"
            dataKey="target"
            stroke="#0000ff"
            strokeWidth={1.5}
            dot={false}
          />

          {/* Dashed Line */}
          <Line
            type="monotone"
            dataKey="actual"
            stroke="#6a0dad"
            strokeWidth={1}
            strokeDasharray="8 5"
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>

      <div className="w-full flex justify-center gap-4">
        <div className="flex gap-2 items-center">
          <p className="size-3 rounded-full bg-[#0000ff]"></p>
          <p className={`${Theme==='Dark' ? 'dark-text-sec' :'light-text-sec'} text-[13px] font-normal`}>
            Total Revnue
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <p className="size-3 rounded-full bg-[#6a0dad]"></p>
          <p className={`${Theme==='Dark' ? 'dark-text-sec' :'light-text-sec'} text-[13px] font-normal`}>
            Orders
          </p>
        </div>
      </div>
    </div>
  );
}
