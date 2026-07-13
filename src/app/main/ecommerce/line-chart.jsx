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
  { month: 1, actual: 45, target: 23 },
  { month: 2, actual: 45, target: 23 },
  { month: 3, actual: 45, target: 23 },
  { month: 4, actual: 50, target: 35 },
  { month: 5, actual: 50, target: 35 },
  { month: 6, actual: 33, target: 35 },
  { month: 7, actual: 26, target: 40 },
  { month: 8, actual: 26, target: 40 },
  { month: 9, actual: 26, target: 40 },
  { month: 10, actual: 20, target: 55 },
  { month: 11, actual: 20, target: 55 },
  { month: 12, actual: 26, target: 55 },
  { month: 13, actual: 26, target: 50 },
  { month: 14, actual: 32, target: 50 },
  { month: 15, actual: 30, target: 74 },
  { month: 16, actual: 28, target: 74 },
  { month: 17, actual: 29, target: 90 },
  { month: 18, actual: 29, target: 90 },
  { month: 19, actual: 30, target: 78 },
  { month: 20, actual: 50, target: 78 },
  { month: 21, actual: 50, target: 33 },
  { month: 22, actual: 55, target: 33 },
  { month: 23, actual: 62, target: 45 },
  { month: 24, actual: 60, target: 48 },
  { month: 25, actual: 60, target: 48 },
];

export default function LineDahsedChart() {
  const { Theme } = useSearch();
  return (
    <div className="w-full p-5">
      <ResponsiveContainer width="100%" height={350} className="outline-none!">
        <ComposedChart data={data}>
          <defs>
            <linearGradient id="actualFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1e88e5" stopOpacity="0.2" />
              <stop offset="75%" stopColor="#1e88e5" stopOpacity="0" />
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
            fillOpacity={0.8}
            dataKey="target"
            stroke="none"
          />

          {/* Normal Line */}
          <Line
            type="monotone"
            dataKey="target"
            stroke="#1e88e5"
            strokeWidth={2.5}
            dot={false}
          />

          {/* Dashed Line */}
          <Line
            type="monotone"
            dataKey="actual"
            stroke="#fb8c00"
            strokeWidth={1}
            strokeDasharray="8 5"
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>

      <div className="w-full flex justify-center gap-4">
        <div className="flex gap-2 items-center">
          <p className="size-3 rounded-full bg-[#1e88e5]"></p>
          <p
            className={`${
              Theme === "Dark" ? "text-[#aab8c5]/60" : "text-[#4c4c5c]/60"
            }  text-[13px] font-normal `}
          >
            Total Revnue
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <p className="size-3 rounded-full bg-[#fb8c00]"></p>
          <p
            className={`${
              Theme === "Dark" ? "text-[#aab8c5]/60" : "text-[#4c4c5c]/60"
            }  text-[13px] font-normal `}
          >
            Orders
          </p>
        </div>
      </div>
    </div>
  );
}
