import React from "react";
import { EllipsisVertical } from "lucide-react";
import { GeographyData, TrafficSourceData } from "@/app/data/data";
import Image from "next/image";
import { GeographyMap } from "./geography";
import { Field, FieldLabel } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { useSearch } from "@/app/context/context";

export default function Traffic() {
  const { Theme } = useSearch();

  return (
    <main className="w-full flex gap-7">
      <div
        className={`"border ${
          Theme === "Dark" ? "dark dark-border" : "light light-border"
        } rounded-[10px] w-[65%] flex flex-col justify-between`}
      >
        <div className="flex flex-col">
          <div className="w-full flex justify-between items-center p-5">
            <h6
              className={`${
                Theme === "Dark" ? "dark-text" : "light-text"
              } text-[14px] flex gap-1 items-center font-medium w-1/2`}
            >
              User Geography Intelligence:
            </h6>

            <div
              className={`w-auto py-2 px-1.5 h-7 flex gap-2 items-center rounded-[6px] border cursor-pointer ${
                Theme === "Dark"
                  ? "dark-border"
                  : "light-border shadow-md shadow-gray-400"
              }`}
            >
              <EllipsisVertical
                className={`size-4 ${
                  Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                } `}
              />
            </div>
          </div>

          <p
            className={`w-full h-px border border-dashed ${
              Theme === "Dark" ? "dark-border" : "light-border"
            }`}
          ></p>
        </div>
        <div className="w-full flex gap-5 p-5">
          <div className="w-[65%]">
            {/* <GeographyMap /> */}
          </div>
          <div className="w-[45%] flex flex-col gap-5">
            {GeographyData.map((item) => (
              <div
                className="w-full flex justify-between items-center"
                key={item.id}
              >
                <div className="w-[70%] flex flex-col gap-3">
                  <Field className="w-full flex flex-col gap-3 ">
                    <FieldLabel htmlFor="progress-upload" className="w-full">
                      <div className="flex items-center gap-0.5">
                        <p className="size-5">
                          <Image
                            src={item.icon}
                            alt="icon"
                            className="size-full rounded-full object-cover"
                          />
                        </p>
                        <p
                          className={`${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          } font-normal text-[14px]`}
                        >
                          {item.title}
                        </p>
                      </div>
                    </FieldLabel>
                    <Progress
                      value={item.value}
                      id="progress-upload"
                      indicatorClassName={item.color}
                    ></Progress>
                  </Field>
                </div>
                <div className="w-[20%]">
                  <p
                    className={`text-[14px] ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    } font-bold`}
                  >
                    {item.value}
                  </p>
                  <p
                    className={`${
                      Theme === "Dark" ? "dark-text-opc" : "light-text-opc"
                    } font-medium text-[14px]`}
                  >
                    {item.percentage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`border ${
          Theme === "Dark" ? "dark" : "light"
        } rounded-[10px] w-[45%]`}
      >
        <div className="w-full flex justify-between items-center p-5">
          <h6
            className={`${
              Theme === "Dark" ? "dark-text" : "light-text"
            } text-[14px] flex gap-1 items-center font-medium w-1/2`}
          >
            Top Traffic Sources:
          </h6>

          <div
            className={`w-auto py-2 px-1.5 h-7 flex gap-2 items-center rounded-[6px] border cursor-pointer ${
              Theme === "Dark"
                ? "dark-border"
                : "light-border shadow-md shadow-gray-400"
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

        <div className="w-full flex gap-5 p-5">
          <div className="w-1/2 flex flex-col gap-5">
            {TrafficSourceData.slice(0, 5).map((item) => (
              <div
                className="w-full h-10 flex items-center border"
                key={item.id}
              >
                <div
                  className={`flex gap-2 h-full! pl-5 items-center justify-start w-full ${item.color}`}
                >
                  <p className="size-6">
                    <Image
                      src={item.social}
                      alt="social"
                      className="size-full object-cover"
                    />
                  </p>
                  <p
                    className={`text-[14px] ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    } font-medium`}
                  >
                    {item.name}
                  </p>
                </div>
                <div
                  className={`${item.lightcolor} pr-5 w-[${
                    item.lightWidth
                  }%] h-full! flex items-center justify-end font-bold ${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  }`}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="w-1/2 flex flex-col gap-5">
            {TrafficSourceData.slice(5, 10).map((item) => (
              <div
                className="w-full h-10 flex items-center border"
                key={item.id}
              >
                <div
                  className={`flex gap-2 h-full! pl-5 items-center justify-start w-full ${item.color}`}
                >
                  <p className="size-5">
                    <Image
                      src={item.social}
                      alt="social"
                      className="size-full object-cover"
                    />
                  </p>
                  <p
                    className={`text-[14px] ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    } font-medium`}
                  >
                    {item.name}
                  </p>
                </div>
                <div
                  className={`${item.lightcolor} pr-5 w-[${
                    item.lightWidth
                  }%] h-full! flex items-center justify-end font-bold ${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  }`}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
