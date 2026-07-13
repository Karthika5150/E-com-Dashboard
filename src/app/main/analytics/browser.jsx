import React from "react";
import { EllipsisVertical, ArrowUp, ArrowDown } from "lucide-react";
import { SessionBrowserData } from "@/app/data/data";
import Image from "next/image";
import DataTableAnalytics from "./analytics";
import { useSearch } from "@/app/context/context";

export default function Browser() {
  const { Theme } = useSearch();

  return (
    <main className="w-full flex gap-7">
      <div
        className={`w-[25%] border ${
          Theme === "Dark" ? "dark" : "light"
        } rounded-[10px] `}
      >
        <div className="w-full flex justify-between items-center p-5">
          <h6
            className={`${
              Theme === "Dark" ? "dark-text" : "light-text"
            } text-[16px] font-medium w-1/2`}
          >
            Sessions By Browser
          </h6>

          <div
            className={`w-auto py-2 px-2 h-8 flex gap-2 items-center rounded-[6px] border cursor-pointer ${
              Theme === "Dark"
                ? "dark-border"
                : "light-border shadow-md shadow-gray-400"
            }`}
          >
            <EllipsisVertical
              className={` size-4 ${
                Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
              }`}
            />
          </div>
        </div>

        <p
          className={`w-full h-px border border-dashed b${
            Theme == "Dark" ? "dark-border" : "light-border"
          }`}
        ></p>

        <div className="p-5 flex w-full flex-col gap-3">
          {SessionBrowserData.map((items) => (
            <div className="w-full flex justify-between " key={items.id}>
              <div className="size-7">
                <Image
                  src={items.browser}
                  alt="browser"
                  className="size-full object-cover"
                />
              </div>
              <div
                className={`text-[14px] font-bold ${
                  Theme === "Dark" ? "dark-text-opc" : "light-text-opc"
                }`}
              >
                {items.percentage}
              </div>
              <div className="flex items-center gap-1">
                <ArrowDown
                  className={`size-4 text-[#e76c5d] ${
                    items.arrow === false ? "block" : "hidden"
                  }`}
                />
                <ArrowUp
                  className={`size-4 text-[#22b07d] ${
                    items.arrow === true ? "block" : "hidden"
                  }`}
                />
                <p
                  className={`text-[14px] font-bold ${
                    Theme === "Dark" ? "dark-text-opc" : "light-text-sec"
                  }`}
                >
                  {items.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        className={`w-[75%] border ${
          Theme === "Dark" ? "dark" : "light"
        } rounded-[10px]`}
      >
        <div className="w-full flex justify-between items-center p-5">
          <h6
            className={`${
              Theme === "Dark" ? "dark-text" : "light-text"
            } text-[16px] font-medium w-1/2`}
          >
            Page Analytics Overview
          </h6>

          <div
            className={`w-auto py-2 px-2 h-8 flex gap-2 items-center rounded-[6px] border cursor-pointer ${
              Theme === "Dark"
                ? "dark-border"
                : " light-border shadow-md shadow-gray-400"
            }`}
          >
            <EllipsisVertical
              className={`size-4 ${
                Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
              }`}
            />
          </div>
        </div>

        <p
          className={`w-full h-px border border-dashed ${
            Theme === "Dark" ? "dark-border" : "light-border"
          }`}
        ></p>

        <DataTableAnalytics />
      </div>
    </main>
  );
}
