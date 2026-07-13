import { useSearch } from "@/app/context/context";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  Label,
} from "recharts";

const data = [
  { name: "Direct", value: 35 },

  { name: "Spoonserd", value: 41 },

  { name: "Affiliate", value: 55 },
];

const total = data.reduce((sum, item) => sum + item.value, 0);

export default function GradientPieChart() {
  const { Theme } = useSearch();

  return (
    <div className="w-full h-[220px] relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          {/* Gradient Colors */}
          <defs>
            <linearGradient id="desktop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2f65e3" />
              <stop offset="100%" stopColor="#2f65e3" />
            </linearGradient>

            <linearGradient id="mobile" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f1f3f5" />
              <stop offset="100%" stopColor="#f1f3f5" />
            </linearGradient>

            <linearGradient id="tablet" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8e3ac4" />
              <stop offset="100%" stopColor="#8e3ac4" />
            </linearGradient>
          </defs>

          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={100}
            dataKey="value"
          >
            <Cell fill="url(#desktop)" />
            <Cell fill="url(#mobile)" />
            <Cell fill="url(#tablet)" />
          </Pie>

          <Tooltip />
          {/* <Legend /> */}
        </PieChart>
      </ResponsiveContainer>

      <div className="w-full flex flex-col gap-3 absolute top-0 justify-center items-center h-full">
        <p
          className={`xl:text-[18px] text-[16px] ${
            Theme === "Dark" ? "dark-text" : "light-text"
          } font-medium`}
        >
          Total
        </p>
        <p
          className={`xl:text-[18px] text-[16px] ${
            Theme === "Dark" ? "dark-text" : "light-text"
          } font-medium`}
        >
          {total}
        </p>
      </div>
    </div>
  );
}
