import { useSearch } from "@/app/context/context";
import React from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    month: "1D",

    Orders: 72,

    Refunds: 4,
  },

  {
    month: "3D",

    Orders: 56,

    Refunds: 3,
  },

  {
    month: "5D",

    Orders: 98,

    Refunds: 13,
  },

  {
    month: "7D",

    Orders: 56,

    Refunds: 8,
  },

  {
    month: "9D",

    Orders: 97,

    Refunds: 12,
  },
  {
    month: "11D",

    Orders: 105,

    Refunds: 11,
  },
  {
    month: "13D",

    Orders: 116,

    Refunds: 13,
  },
  {
    month: "15D",

    Orders: 115,

    Refunds: 13,
  },
];

const StackedBarChart = () => {
  const { Theme } = useSearch();

  return (
    <div className="px-5 pt-5 pb-8 size-full relative">
      <ResponsiveContainer
        width="100%"
        height="86%"
        margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
        className={"outline-none!"}
      >
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={{
              stroke: "#4c4c5c10",
              strokeWidth: 0,
            }}
            tick={{
              fill: Theme === "Dark" ? "#aab8c5" : '"#4c4c5c"',
              fontSize: 12,
              fontFamily: "var(--font-hanken)",
            }}
          />
          <YAxis
            tickLine={false}
            tick={{
              fill: Theme === "Dark" ? "#aab8c5" : '"#4c4c5c"',
              fontSize: 12,
              fontFamily: "var(--font-hanken)",
            }}
            axisLine={{
              stroke: "#4c4c5c10",
              strokeWidth: 0,
            }}
          />
          <Tooltip />
          {/* <Legend /> */}

          <Bar
            dataKey="Orders"
            stackId="a"
            fill="#417ff1"
            name="Orders"
            barSize={10}
          />

          <Bar
            dataKey="Refunds"
            stackId="a"
            fill="#f2994a"
            name="Refunds"
            barSize={10}
          />
        </BarChart>
      </ResponsiveContainer>

      <div className="flex w-full justify-center gap-2">
        <div className="flex items-center gap-1">
          <p className="size-3 bg-[#417ff1]"></p>
          <p className={`${Theme==='Dark' ? 'dark-text' :'light-text'} font-normal text-[14px]`}>
            Orders
          </p>
        </div>
        <div className="flex items-center gap-1">
          <p className="size-3 bg-[#f2994a]"></p>
          <p className={`${Theme==='Dark' ? 'dark-text' :'light-text'} font-normal text-[14px]`}>
            Refunds
          </p>
        </div>
      </div>
    </div>
  );
};

export default StackedBarChart;
