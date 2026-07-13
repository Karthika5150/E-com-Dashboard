import React from "react";
import { Chart } from "react-google-charts";

export const data = [
  ["Country", "Popularity"],
  ["Germany", 200],
  ["United States", 300],
  ["Brazil", 400],
  ["Canada", 500],
  ["France", 600],
  ["RU", 700],
];

export function GeographyMap() {
  const options = {
    backgroundColor: {
      fill: "transparent",
      storke: "transparent",
    },
    datalessRegionColor: "#e5e7eb26",
    colorAxis: {
      colors: ["#93c5fd", "#2563eb"],
      legend: {
        position: "none",
        visible:'none'
      },
    },
    defaultColor: "#f5f5f5",
  };

  return (
    <Chart
      chartEvents={[
        {
          eventName: "select",
          callback: ({ chartWrapper }) => {
            const chart = chartWrapper.getChart();
            const selection = chart.getSelection();
            if (selection.length === 0) return;
            const region = data[selection[0].row + 1];
            console.log("Selected : " + region);
          },
        },
        // {
        //   eventName: "ready",
        //   callback: () => {
        //     const group = document.querySelectorAll("svg g");
        //     group.forEach((g) => {
        //       if (
        //         g.textContent?.includes("200") &&
        //         g.textContent?.includes("700")
        //       ) {
        //         g.remove();
        //       }
        //     });
        //   },
        // },
      ]}
      chartType="GeoChart"
      width="100%"
      height="100%"
      data={data}
      options={options}
    />
  );
}
