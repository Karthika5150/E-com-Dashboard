"use client";
import React from "react";
import {
  ChevronRight,
  ArrowUp,
  ArrowDown,
  CalendarDays,
  CloudDownload,
  EllipsisVertical,
  StarCheck,
} from "lucide-react";
import StackedBarChart from "./barchart";
import {
  DashboardAnalytics,
  MarketingData,
  sessionOverviewData,
  TotalVistorData,
} from "@/app/data/data";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Field, FieldLabel } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import LineDahsedChart from "./line-chart";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GradientPieChart from "./pie-chart";
import Traffic from "./traffic";
import Browser from "./browser";
import { useSearch } from "@/app/context/context";

export default function AnalyticsPage() {
  const { Theme } = useSearch();

  return (
    <main
      className={` h-screen px-5 overflow-y-auto no-scrollbar flex flex-col gap-7 pb-7 mt-17`}
    >
      {/* main container */}

      <div className="flex flex-col gap-5 pt-4">
        <div className="">
          <div className="flex justify-between items-center">
            <p
              className={`text-[14px]  font-bold ${
                Theme === "Dark" ? "dark-text" : "light-text"
              }`}
            >
              Analytics
            </p>

            <div className="flex gap-1">
              <p
                className={`text-[14px] ${
                  Theme === "Dark" ? "dark-text" : "light-text"
                } hover:text-[#376aed]  font-normal cursor-pointer`}
              >
                Paces
              </p>

              <ChevronRight
                className={`size-5 ${
                  Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                }`}
              />

              <p
                className={`text-[14px] ${
                  Theme === "Dark" ? "dark-text" : "light-text"
                } hover:text-[#376aed]  font-normal cursor-pointer`}
              >
                Dashboard
              </p>

              <ChevronRight
                className={`size-5 ${
                  Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                }`}
              />

              <p
                className={`text-[14px] ${
                  Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                } hover:text-[#376aed]  font-normal cursor-pointer`}
              >
                Analytics
              </p>
            </div>
          </div>
        </div>

        <div className="w-full grid grid-cols-3 gap-7">
          <div
            className={`border ${
              Theme === "Dark" ? "dark" : "light"
            } flex flex-col justify-between h-auto w-full rounded-[10px]`}
          >
            <div className="w-full flex justify-between items-center p-5">
              <h6
                className={`${
                  Theme === "Dark" ? "dark-text" : "light-text"
                } text-[16px] font-medium  w-1/2`}
              >
                TOTAL ORDERS
              </h6>

              <div
                className={`w-22 py-2 px-2 h-8 flex gap-2 items-center rounded-[6px] border cursor-pointer ${
                  Theme === "Dark"
                    ? "dark-border"
                    : "shadow-gray-400 light-border"
                } shadow-md `}
              >
                <CloudDownload
                  className={`size-4 ${
                    Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                  }`}
                />
                <p
                  className={`${
                    Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                  }  font-normal text-[14px]`}
                >
                  export
                </p>
              </div>
            </div>

            <div className="w-full h-68">
              <div className="px-5 flex items-center gap-2">
                <div className="bg-[#22b07d] size-9 rounded-full flex items-center justify-center">
                  <CalendarDays className="text-white size-4" />
                </div>
                <p
                  className={` font-medium ${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  } text-[20px]`}
                >
                  $658.80k
                </p>
                <div className="bg-[#e76c5d26] flex items-center gap-0.5  rounded-[30px] px-1.5 py-0.5">
                  <ArrowDown className="text-[#e76c5d] size-4" />
                  <p className="text-[13px] text-[#e76c5d]   font-medium">
                    3.21%
                  </p>
                </div>
              </div>
              <StackedBarChart />
            </div>
          </div>

          <div
            className={`border ${
              Theme === "Dark" ? "dark" : "light"
            } flex flex-col h-auto w-full p-5 rounded-[10px]`}
          >
            <div className="w-full flex justify-between items-center">
              <h6
                className={`${
                  Theme === "Dark" ? "dark-text" : "light-text"
                } text-[16px] font-medium  w-1/2`}
              >
                TOTAL VISITORS
              </h6>

              <div
                className={`w-22 py-2 px-2 h-8 flex gap-2 items-center rounded-[6px] border cursor-pointer ${
                  Theme === "Dark"
                    ? "dark-border"
                    : "shadow-gray-400 light-border"
                } shadow-md`}
              >
                <CloudDownload
                  className={`size-4  ${
                    Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                  }`}
                />
                <p
                  className={`${
                    Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                  }  font-normal text-[14px]`}
                >
                  export
                </p>
              </div>
            </div>

            <div className=" flex items-center gap-2">
              <div className="bg-[#9b48c6] size-9 rounded-full flex items-center justify-center">
                <CalendarDays className="text-white size-4" />
              </div>
              <p
                className={` font-medium ${
                  Theme === "Dark" ? "dark-text" : "light-text"
                } text-[20px]`}
              >
                82.30M
              </p>
              <div className="bg-[#22b07d26] flex items-center gap-0.5  rounded-[30px] px-1.5 py-0.5">
                <ArrowDown className="text-[#22b07d] size-4" />
                <p className="text-[13px] text-[#22b07d]   font-medium">
                  3.21%
                </p>
              </div>
            </div>

            <div className="pt-5">
              <div className="w-full flex justify-between">
                <p
                  className={`text-[14px]  font-normal ${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  }`}
                >
                  MOBILE PHONE
                </p>
                <p
                  className={`text-[14px]  font-normal ${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  }`}
                >
                  DESKTOP
                </p>
              </div>

              <div className="w-full flex justify-between">
                <p
                  className={`text-[16px]  font-medium ${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  }`}
                >
                  69.40%
                </p>
                <p
                  className={`text-[16px]  font-medium ${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  }`}
                >
                  30.60%
                </p>
              </div>

              <div className="my-2.5 flex gap-1 w-full">
                <div className="w-[70%] flex flex-col gap-1">
                  <p className="w-full h-3 bg-[#9b48c6] rounded-l-[30px] "></p>
                  <p
                    className={`text-[14px] ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    }  font-normal`}
                  >
                    41,729 Sessions
                  </p>
                </div>
                <div className="flex flex-col justify-start w-[30%]">
                  <p className="w-full h-3 bg-[#32a7e2] rounded-r-[30px] "></p>
                  <p
                    className={`text-[14px] ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    }  font-normal`}
                  >
                    18,549 Sessions
                  </p>
                </div>
              </div>

              <div className="w-full">
                <Table>
                  <TableHeader>
                    <TableRow className="">
                      <TableHead
                        className={`text-[14px] ${
                          Theme === "Dark" ? "dark-text" : "light-text"
                        }  font-bold px-5!`}
                        align="left"
                      >
                        GOAL
                      </TableHead>
                      <TableHead
                        className={`text-[14px] ${
                          Theme === "Dark" ? "dark-text" : "light-text"
                        }  font-bold`}
                      >
                        COMPLETED
                      </TableHead>
                      <TableHead
                        className={`text-[14px] ${
                          Theme === "Dark" ? "dark-text" : "light-text"
                        }  font-bold`}
                      >
                        TARGET
                      </TableHead>
                      <TableHead
                        className={`text-[14px] ${
                          Theme === "Dark" ? "dark-text" : "light-text"
                        }  font-bold`}
                      >
                        PROGRESS
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {TotalVistorData.map((item) => (
                      <TableRow key={item.id} className="">
                        <TableCell
                          className={`font-medium ${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          } text-[14px]  pl-5`}
                        >
                          {item.title}
                        </TableCell>
                        <TableCell
                          className={`font-medium ${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          } text-[14px]  pl-5`}
                        >
                          {item.completed}
                        </TableCell>
                        <TableCell
                          className={`font-medium ${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          } text-[14px]  pl-5`}
                        >
                          {item.target}
                        </TableCell>
                        <TableCell
                          className={`font-medium ${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          } text-[14px]  pl-5`}
                        >
                          {item.progress}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>

          <div
            className={`border ${
              Theme === "Dark" ? "dark" : "light"
            } flex flex-col h-auto w-full p-5 rounded-[10px]`}
          >
            <div className="w-full flex justify-between items-center">
              <h6
                className={`${
                  Theme === "Dark" ? "dark-text" : "light-text"
                } text-[16px] font-medium  w-1/2`}
              >
                TOTAL SUBSCRIBERS
              </h6>

              <div
                className={`w-22 py-2 px-2 h-8 flex gap-2 items-center rounded-[6px] border cursor-pointer ${
                  Theme === "Dark"
                    ? "dark-border"
                    : "light-border shadow-gray-400"
                } shadow-md`}
              >
                <CloudDownload
                  className={`size-4 ${
                    Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                  }`}
                />
                <p
                  className={`${
                    Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                  }  font-normal text-[14px]`}
                >
                  export
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <div className="bg-[#9b48c6] size-9 rounded-full flex items-center justify-center">
                <CalendarDays className="text-white size-4" />
              </div>
              <p
                className={` font-medium ${
                  Theme === "Dark" ? "dark-text" : "light-text"
                } text-[20px]`}
              >
                55.60K
              </p>
              <div className="bg-[#22b07d26] flex items-center gap-0.5  rounded-[30px] px-1.5 py-0.5">
                <ArrowDown className="text-[#22b07d] size-4" />
                <p className="text-[13px] text-[#22b07d]   font-medium">
                  4.87%
                </p>
              </div>
            </div>

            {MarketingData.map((item) => (
              <Field className="w-full mt-5 flex flex-col gap-3" key={item.id}>
                <FieldLabel htmlFor="progress-upload" className="w-full">
                  <span
                    className={`text-[14px]  font-medium ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    } w-1/2`}
                  >
                    {item.title}
                  </span>
                  <div className="w-1/2 flex gap-5 justify-end">
                    <p
                      className={`${
                        Theme === "Dark" ? "dark-text" : "light-text"
                      }  font-normal text-[14px]`}
                    >
                      {item.no}
                    </p>
                    <p
                      className={`${
                        Theme === "Dark" ? "dark-text" : "light-text"
                      }  font-normal text-[14px]`}
                    >
                      {item.percentage}
                    </p>
                  </div>
                </FieldLabel>
                <Progress
                  value={item.value}
                  id="progress-upload"
                  indicatorClassName={item.color}
                ></Progress>
              </Field>
            ))}

            <div
              className={`p-3 mt-5 rounded-[10px] border border-dashed ${
                Theme === "Dark" ? "dark-border" : "light-border"
              } flex items-center justify-between`}
            >
              <div className="flex gap-3 items-center">
                <div className="size-11 flex items-center justify-center rounded-full bg-[#ff870026] text-[#ff8700] ">
                  <StarCheck className="size-5" />
                </div>
                <div>
                  <p
                    className={`${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    }  font-normal text-[14px]`}
                  >
                    Congratulations!
                  </p>
                  <p
                    className={`${
                      Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                    } text-[14px]  font-normal`}
                  >
                    You've just hit a new record.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-0.5">
                <p
                  className={`${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  }  font-normal text-[14px]`}
                >
                  25.9K
                </p>
                <p
                  className={`${
                    Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                  } text-[14px]  font-normal`}
                >
                  ORDERS
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full gap-7">
        <div
          className={`border ${
            Theme === "Dark" ? "dark" : "light"
          } rounded-[10px] w-[75%]`}
        >
          <div className="w-full flex justify-between items-center p-5">
            <h6
              className={`${
                Theme === "Dark" ? "dark-text" : "light-text"
              } text-[16px] font-medium `}
            >
              Sessions Overview{" "}
              <span
                className={`${Theme === "Dark" ? "dark-text" : "light-text"}`}
              >
                (609.5K Sessions)
              </span>
            </h6>
            <div className="w-1/2 flex gap-4 items-center justify-end">
              <div
                className={`w-22 py-2 px-2 h-8 flex gap-2 items-center rounded-[6px] border cursor-pointer ${
                  Theme === "Dark"
                    ? "dark-border"
                    : "light-border shadow-gray-400"
                } shadow-md`}
              >
                <CloudDownload
                  className={`size-4 ${
                    Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                  } `}
                />
                <p
                  className={`${
                    Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                  }  font-normal text-[14px]`}
                >
                  export
                </p>
              </div>

              <div
                className={`w-22 py-2 px-2 h-8 flex gap-2 items-center rounded-[6px] border cursor-pointer ${
                  Theme === "Dark"
                    ? "dark-border"
                    : "light-border shadow-gray-400"
                } shadow-md`}
              >
                <CloudDownload
                  className={`size-4 ${
                    Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                  } `}
                />
                <p
                  className={` ${
                    Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                  }  font-normal text-[14px]`}
                >
                  import
                </p>
              </div>
            </div>
          </div>

          <p
            className={`w-full h-px  border border-dashed ${
              Theme === "Dark" ? "dark-border" : "light-border"
            }`}
          ></p>

          <div className="w-full flex justify-between">
            <Tabs defaultValue="Today" className="w-full! py-5 px-4">
              <TabsList
                variant="line"
                className={"w-full flex! justify-between px-4 py-5"}
              >
                {sessionOverviewData.map((item, index) => (
                  <TabsTrigger
                    value={item}
                    key={index}
                    className="py-5 px-4 group-data-horizontal/tabs:after:bottom-[-22px]! group-data-horizontal/tabs:after:h-px! after:bg-[#376aed] cursor-pointer"
                  >
                    <div className="flex gap-2 items-center">
                      <div className="size-9 rounded-full bg-[#32a7e226] text-[#32a7e2] flex items-center justify-center">
                        <CloudDownload className="size-4" />
                      </div>
                      <div className="flex flex-col ">
                        <p
                          className={`${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          }  font-normal text-[14px] text-start`}
                        >
                          {item.title}
                        </p>
                        <div className="flex  gap-2">
                          <p
                            className={`${
                              Theme === "Dark" ? "dark-text" : "light-text"
                            } text-[20px]  font-bold`}
                          >
                            {item.value}
                          </p>
                          <p
                            className={` font-medium ${
                              item.arrow === true
                                ? "text-[#22b07d]"
                                : "text-[#e76c5d]"
                            } text-[14px] flex gap-0.5 items-center`}
                          >
                            <ArrowUp
                              className={`size-4 text-[#22b07d] ${
                                item.arrow === true ? "block" : "hidden"
                              }`}
                            />

                            <ArrowDown
                              className={`size-4 text-[#e76c5d] ${
                                item.arrow === true ? "hidden" : "block"
                              }`}
                            />
                            {item.arrowvalue}
                          </p>
                        </div>
                      </div>
                    </div>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          <p
            className={`w-full h-px  border ${
              Theme === "Dark" ? "dark-border" : "light-border"
            }`}
          ></p>

          <LineDahsedChart />
        </div>

        <div
          className={`border ${
            Theme === "Dark" ? "dark" : "light"
          } rounded-[10px] w-[25%]`}
        >
          <div className="w-full flex justify-between items-center p-5">
            <h6
              className={`${
                Theme === "Dark" ? "dark-text" : "light-text"
              } text-[14px] flex gap-1 items-center font-medium  w-1/2`}
            >
              Audience Insights
            </h6>

            <div
              className={`w-auto py-2 px-1.5 h-7 flex gap-2 items-center rounded-[6px] border cursor-pointer border-[#4c4c5c]/10 shadow-md ${
                Theme === "Dark" ? "" : "shadow-gray-400"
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

          <div className="w-full grid grid-cols-2">
            {["190", "250"].map((item, index) => (
              <div
                className={`w-full  ${
                  index === 0 ? " border-r border-dashed" : ""
                } ${Theme === "Dark" ? "dark-border" : "light-border"}`}
                key={index}
              >
                <div className="py-3 flex items-center justify-center gap-2">
                  <CalendarDays
                    className={`size-5 ${
                      Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                    }`}
                  />
                  <p
                    className={`text-[20px] ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    }  font-bold`}
                  >
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p
            className={`w-full h-px border border-dashed ${
              Theme === "Dark" ? "dark-border" : "light-border"
            }`}
          ></p>

          <div className="w-full">
            <GradientPieChart />

            <div className="px-5">
              <Table className={""}>
                <TableHeader className={`${Theme==='Dark' ? 'bg-[#eef2f7]!' :'bg-[#eef2f7]!'} w-full!`}>
                  <TableRow className="">
                    <TableHead
                      className={`text-[14px] ${
                        Theme === "Dark" ? "dark-text " : "light-text"
                      }  font-bold px-5!`}
                      align="left"
                    >
                      PAGE
                    </TableHead>
                    <TableHead
                      className={`text-[14px] ${
                        Theme === "Dark" ? "dark-text" : "light-text"
                      }  font-bold `}
                    >
                      VIEWS
                    </TableHead>
                    <TableHead
                      className={`text-[14px] ${
                        Theme === "Dark" ? "dark-text" : "light-text"
                      }  font-bold `}
                    >
                      B.RATE
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {DashboardAnalytics.map((item) => (
                    <TableRow key={item.id} className="">
                      <TableCell
                        className={`font-medium ${
                          Theme === "Dark" ? "dark-text" : "light-text"
                        } text-[14px]  pl-5`}
                      >
                        {item.title}
                      </TableCell>
                      <TableCell
                        className={`font-medium ${
                          Theme === "Dark" ? "dark-text" : "light-text"
                        } text-[14px]  pl-5`}
                      >
                        {item.views}
                      </TableCell>
                      <TableCell
                        className={`font-medium ${
                          Theme === "Dark" ? "dark-text" : "light-text"
                        } text-[14px]  pl-5`}
                      >
                        {item.brate}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="w-full flex justify-center">
              <button className="w-25 py-1 h-8 rounded-[6px] border border-[#9b48c6] bg-[#9b48c6] relative ">
                <span className="w-full h-8 bg-[linear-gradient(180deg,rgba(255,255,255,0.3),rgba(255,255,255,0))] absolute inset-0   font-normal text-[14px] flex items-center justify-center text-white">
                  View All <ChevronRight className="size-4 text-white" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <Traffic />
      <Browser />
    </main>
  );
}
