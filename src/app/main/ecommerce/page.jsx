"use client";
import React, { useEffect, useState } from "react";
import Topnav from "@/app/components/top-nav";
import {
  ChevronRight,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  Star,
  CalendarDays,
  EllipsisVertical,
  Clock5,
} from "lucide-react";
import Link from "next/link";
import { LandingCardClasses, MainCardData } from "@/app/data/data";
import Img1 from "../../../../public/assets/email.svg";
import Image from "next/image";
import GradientPieChart from "./pie-chart";
import Sales from "./sales";
import RecentOrder from "./recent-orders";
import { useSearch } from "@/app/context/context";

export default function Ecommerce() {
  const [time, setTime] = useState("");
  const { Theme, ModelName, Position } = useSearch();

  const currentDate = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  useEffect(() => {
    const handleUpdate = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour12: false,
        })
      );
    };

    handleUpdate();

    const interval = setInterval(handleUpdate, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <main className={` px-5 overflow-y-auto no-scrollbar h-screen mt-17`}>
      {/* main container */}

      <div className="flex flex-col gap-5 py-4">
        <div className="">
          <div className="flex justify-between items-center">
            <p
              className={`text-[14px]  font-bold ${
                Theme === "Dark" ? "dark-text" : "light-text"
              }`}
            >
              eCommerce
            </p>

            <div className="flex gap-1">
              <p
                className={`${
                  Theme === "Dark" ? "dark-text" : "light-text"
                } text-[14px]  hover:text-[#376aed]  font-normal  cursor-pointer`}
              >
                Paces
              </p>

              <ChevronRight
                className={`size-5 ${
                  Theme === "Dark" ? "dark-text" : "light-text"
                }`}
              />

              <p
                className={`${
                  Theme === "Dark" ? "dark-text" : "light-text"
                } text-[14px]  hover:text-[#376aed]  font-normal  cursor-pointer`}
              >
                Dashboard
              </p>

              <ChevronRight
                className={`size-5 ${
                  Theme === "Dark" ? "dark-text" : "light-text"
                }`}
              />

              <p
                className={`${
                  Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                } text-[14px]  hover:text-[#376aed]  font-normal  cursor-pointer`}
              >
                eCommerce
              </p>
            </div>
          </div>
        </div>

        <div className="w-full flex  gap-5">
          <div className="grid grid-cols-2 gap-5 w-[40%]">
            {MainCardData.map((item) => (
              <div
                className={`${LandingCardClasses[ModelName]} flex flex-col justify-between h-[170px] w-full p-5 rounded-[10px]`}
                key={item.id}
              >
                <div className="w-full flex justify-between">
                  <p
                    className={` font-medium text-[14px] ${
                      Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                    }`}
                  >
                    {item.title}
                  </p>

                  <div
                    className={`size-9 rounded-full bg-[#376aed26] flex items-center justify-center ${
                      item.icon === "" ? "hidden" : "block"
                    }`}
                  >
                    {item.icon}
                  </div>
                </div>

                <div
                  className={`w-full  justify-between ${
                    item.id === 0 ? "flex" : "hidden"
                  }`}
                >
                  <p
                    className={`text-[20px]  font-medium ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    } mt-4 `}
                  >
                    David Dev!
                  </p>
                  <p className="w-25">
                    <Image
                      src={Img1}
                      alt="img"
                      className="size-full object-cover"
                    />
                  </p>
                </div>

                <p
                  className={`text-[20px]  font-medium ${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  } ${item.id === 0 ? "hidden" : "block"}`}
                >
                  {item.no}
                </p>

                <div
                  className={`${
                    item.id === 0 ? "hidden" : "flex"
                  } items-center gap-2 mt-3`}
                >
                  <div className="flex gap-1 items-center">
                    <ArrowDown
                      className={`size-5 text-[#e76c5d] ${
                        item.arrow ? "hidden" : "block"
                      }`}
                    />

                    <ArrowUp
                      className={`size-5 text-[#22b07d] ${
                        item.arrow ? "block" : "hidden"
                      }`}
                    />
                    <p
                      className={` text-[12px] font-normal ${
                        item.arrow ? "text-[#22b07d]" : "text-[#e76c5d]"
                      }`}
                    >
                      {item.arrowValue}%
                    </p>
                  </div>
                  <p
                    className={`text-[14px]  ${
                      Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                    } font-normal`}
                  >
                    {item.time}
                  </p>
                </div>

                <div
                  className={`${
                    item.id === 0 ? "flex" : "hidden"
                  }  w-full justify-between pt-4`}
                >
                  <div className="flex items-center gap-2">
                    <CalendarDays
                      className={`size-4 ${
                        Theme === "Dark" ? "dark-text" : "light-text"
                      } `}
                    />
                    <p
                      className={`${
                        Theme === "Dark" ? "dark-text" : "light-text"
                      } font-bold  text-[13px]`}
                    >
                      {currentDate}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock5
                      className={`size-4 ${
                        Theme === "Dark" ? "dark-text" : "light-text"
                      }`}
                    />
                    <p
                      className={`${
                        Theme === "Dark" ? "dark-text" : "light-text"
                      } font-bold  text-[13px]`}
                    >
                      {time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={`w-[30%] ${LandingCardClasses[ModelName]} `}>
            <div className="w-full flex justify-between items-center p-5">
              <h6
                className={`${
                  Theme === "Dark" ? "dark-text" : "light-text"
                } text-[16px] font-medium `}
              >
                Store performance analytics
              </h6>

              <div className="w-auto p-2 h-8 rounded-[6px] border cursor-pointer  shadow-md flex items-center gap-3 ">
                <RefreshCw
                  className={`size-4 ${
                    Theme === "Dark"
                      ? "dark-text dark-border"
                      : "light-text shadow-gray-400 light-border"
                  }`}
                />

                <p
                  className={`text-[14px]  font-normal text-[#4c4c5c] ${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  }`}
                >
                  Refresh
                </p>
              </div>
            </div>

            <p className="w-full h-px  border border-dashed border-[#4c4c5c]/10"></p>

            <div className="p-5">
              <GradientPieChart />

              <div className="w-full flex justify-center">
                <div
                  className={`shadow-sm ${
                    Theme === "Dark"
                      ? "dark-border"
                      : "light-border shadow-gray-400"
                  }  w-auto px-2 py-0.5 cursor-pointer border rounded-[30px] flex justify-center items-center gap-2`}
                >
                  <Star className="text-[#e76c5d] size-4" />
                  <p
                    className={`text-[14px] ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    }  font-medium`}
                  >
                    POOR SALES
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={`w-[30%]  ${LandingCardClasses[ModelName]} `}>
            <div className="w-full flex justify-between items-center p-5">
              <h6
                className={`${
                  Theme === "Dark" ? "dark-text" : "light-text"
                } text-[16px] font-medium `}
              >
                Weekly Performance insigts
              </h6>

              <div className="w-auto p-2 h-8 rounded-[6px] border cursor-pointer  shadow-md  flex items-center gap-3 ">
                <EllipsisVertical
                  className={`size-4 ${
                    Theme === "Dark"
                      ? "dark-text dark-border"
                      : "light-text shadow-gray-400 light-border"
                  }`}
                />
              </div>
            </div>

            <p
              className={`w-full h-px  border border-dashed ${
                Theme === "Dark" ? "dark-border" : "light-border"
              }`}
            ></p>
          </div>
        </div>

        <Sales />
        <RecentOrder />
      </div>
    </main>
  );
}
