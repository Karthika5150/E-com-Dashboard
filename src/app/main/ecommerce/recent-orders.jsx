"use client";
import React, { useState } from "react";
import {
  CloudDownload,
  EllipsisVertical,
  StarCheck,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  RecentActivityData,
  RecentOrderData,
  RecentOrderLocData,
} from "../../data/data";
import { LandingCardClasses } from "../../data/data";
import { useSearch } from "@/app/context/context";

export default function RecentOrder() {
  const [currentPage, setCurrentPage] = useState(1);

  const { Theme, ModelName } = useSearch();

  const itemsPerpage = 5;

  const totalPages = Math.ceil(RecentOrderData.length / itemsPerpage);

  const startIndex = (currentPage - 1) * itemsPerpage;
  const endIndex = startIndex + itemsPerpage;

  const displayData = RecentOrderData.slice(startIndex, endIndex);

  return (
    <main className="w-full flex gap-5">
      <div className={`${LandingCardClasses[ModelName]} w-[44%]`}>
        <div className="w-full flex justify-between items-center p-5">
          <h6
            className={`${
              Theme === "Dark" ? "dark-text" : "light-text"
            } text-[14px] flex gap-1 items-center font-medium  w-1/2`}
          >
            Recent Orders{" "}
            <span className="font-medium text-[12px]">
              (186.25k Transakctions)
            </span>
          </h6>

          <div className="w-1/2 flex gap-4 items-center justify-end">
            <div
              className={`w-22 py-2 px-2 h-8 flex gap-2 items-center rounded-[6px] border cursor-pointer shadow-md ${
                Theme === "Dark"
                  ? "dark-border"
                  : "light-border shadow-gray-400"
              }`}
            >
              <CloudDownload
                className={`size-4 ${
                  Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                }`}
              />
              <p
                className={`${
                  Theme === "dark" ? "dark-text-sec" : "light-text-sec"
                }  font-normal text-[14px]`}
              >
                export
              </p>
            </div>

            <div
              className={`w-22 py-2 px-2 h-8 flex gap-2 items-center rounded-[6px] border cursor-pointer shadow-md ${
                Theme === "Dark"
                  ? "dark-border"
                  : "light-border shadow-gray-400"
              }`}
            >
              <CloudDownload
                className={`size-4 ${
                  Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                }`}
              />
              <p
                className={`${
                  Theme === "dark" ? "dark-text-sec" : "light-text-sec"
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

        <Table>
          <TableHeader>
            <TableRow className="">
              <TableHead
                className={`text-[11.5px] ${
                  Theme === "Dark" ? "dark-text" : "light-text"
                }  font-bold px-5!`}
                align="left"
              >
                #ID
              </TableHead>
              <TableHead
                className={`text-[11.5px] ${
                  Theme === "Dark" ? "dark-text" : "light-text"
                }  font-bold`}
              >
                CUSTOMER
              </TableHead>
              <TableHead
                className={`text-[11.5px] ${
                  Theme === "Dark" ? "dark-text" : "light-text"
                }  font-bold`}
              >
                DATE
              </TableHead>
              <TableHead
                className={`text-[11.5px] ${
                  Theme === "Dark" ? "dark-text" : "light-text"
                }  font-bold`}
              >
                AMOUNT
              </TableHead>
              <TableHead
                className={`text-[11.5px] ${
                  Theme === "Dark" ? "dark-text" : "light-text"
                }  font-bold`}
              >
                PAYMENT
              </TableHead>
              <TableHead
                className={`text-[11.5px] ${
                  Theme === "Dark" ? "dark-text" : "light-text"
                }  font-bold`}
              >
                STATUS
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayData.map((item) => (
              <TableRow key={item.id}>
                <TableCell
                  className={`font-medium ${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  } text-[12px]  pl-5`}
                >
                  #ORD-{item.id}
                </TableCell>

                <TableCell>
                  <div className="flex flex-col ">
                    <p
                      className={`text-[12px]  font-medium ${
                        Theme === "Dark" ? "dark-text" : "light-text"
                      }`}
                    >
                      {item.customerName}
                    </p>
                    <p
                      className={`${
                        Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                      } text-[12px]  font-medium`}
                    >
                      {item.customerEmail}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <p
                    className={`text-[12px]  font-medium ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    }`}
                  >
                    {item.date}
                  </p>
                </TableCell>
                <TableCell>
                  <p
                    className={`text-[12px]  font-medium ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    }`}
                  >
                    ${item.amount}
                  </p>
                </TableCell>
                <TableCell>
                  <p
                    className={`text-[12px]  font-medium ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    }`}
                  >
                    {item.payment}
                  </p>
                </TableCell>
                <TableCell>
                  <p
                    className={`text-[12px]  font-medium ${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    }`}
                  >
                    {item.status}
                  </p>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="p-5 flex justify-between items-center">
          <p
            className={`${
              Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
            }  font-normal text-[15px] flex gap-1`}
          >
            Showing <span className="font-medium">1</span> to{" "}
            <span className="font-medium">6</span> of{" "}
            <span className="font-medium">{RecentOrderData.length}</span>{" "}
            Prodcuts
          </p>

          <div className="flex items-center gap-3">
            <p
              className={`size-[30px] rounded-[6px] ${
                Theme === "Dark"
                  ? "bg-[#1b1c22] border-white/10"
                  : "bg-white border-[#9ba6b7]"
              } flex items-center justify-center border `}
            >
              <ChevronLeft className="size-5 text-[#9ba6b7]" />
            </p>

            <div className="flex gap-2">
              <div className="size-7.5 rounded-[6px] border border-[#376aed] bg-[#376aed]">
                <p className="bg-[linear-gradient(180deg,rgba(255,255,255,0.3),rgba(255,255,255,0))] text-[14px]  font-medium text-white flex items-center justify-center size-full">
                  1
                </p>
              </div>
              <div className="size-7.5 rounded-[6px] border border-[#376aed] bg-[#376aed]">
                <p className="bg-[linear-gradient(180deg,rgba(255,255,255,0.3),rgba(255,255,255,0))] text-[14px]  font-medium text-white flex items-center justify-center size-full">
                  {totalPages}
                </p>
              </div>
            </div>

            <p
              className={`size-[30px] rounded-[6px] ${
                Theme === "Dark"
                  ? "bg-[#1b1c22] border-white/10"
                  : "bg-white border-[#9ba6b7]"
              } flex items-center justify-center border `}
            >
              <ChevronRight className="size-5 text-[#9ba6b7]" />
            </p>
          </div>
        </div>
      </div>

      <div className={`${LandingCardClasses[ModelName]}  w-[28%]`}>
        <div className="w-full flex justify-between items-center p-5">
          <h6
            className={`${
              Theme === "Dark" ? "dark-text" : "light-text"
            } text-[14px] flex gap-1 items-center font-medium  w-1/2`}
          >
            Revenue by locations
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
          className={`w-full h-px  border border-dashed ${
            Theme === "Dark" ? "dark-border" : "light-border"
          }`}
        ></p>

        <div className="w-full p-5 ">
          <div
            className={`p-3 rounded-[10px] border border-dashed ${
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

          <div className="w-full flex justify-between flex-col mt-5 gap-3">
            {RecentOrderLocData.map((item) => (
              <div
                key={item.id}
                className="flex justify-between w-full gap-0.5"
              >
                <div className="flex items-center gap-1">
                  <p
                    className={`size-3 rounded-full border ${
                      item.id === 0
                        ? "border-[#32a7e2]"
                        : item.id === 1
                        ? "border-[#376aed]"
                        : "border-[#9b48e6]"
                    }`}
                  ></p>
                  <p
                    className={`${
                      Theme === "Dark" ? "dark-text" : "light-text"
                    }  font-medium text-[14px]`}
                  >
                    {item.state}
                  </p>
                </div>

                <p
                  className={`${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  } text-[14px]  font-bold`}
                >
                  {item.price}{" "}
                  <span
                    className={`${
                      Theme === "Dark" ? "light-text-sec" : "light-text-sec"
                    } font-normal`}
                  >
                    Revenue
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={`${LandingCardClasses[ModelName]} w-[28%]`}>
        <div className="w-full flex justify-between items-center p-5">
          <h6
            className={`${
              Theme === "Dark" ? "dark-text" : "light-text"
            } text-[14px] flex gap-1 items-center font-medium  w-1/2`}
          >
            Recent Activity
          </h6>

          <div
            className={`w-auto py-2 px-1.5 h-7 flex gap-2 items-center rounded-[6px] border cursor-pointer shadow-md ${
              Theme === "Dark" ? "dark-border" : "light-border shadow-gray-400"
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
          className={`w-full h-px  border border-dashed ${
            Theme === "Dark" ? "dark-border" : "light-border"
          }`}
        ></p>

        <div className="w-full overflow-y-auto no-scrollbar  max-h-[350px] flex flex-col p-5">
          {RecentActivityData.map((val) => (
            <div className="w-full flex items-center gap-1" key={val.id}>
              <div className="">
                <p
                  className={`size-[30px] flex items-center justify-center rounded-full ${
                    val.id === 0
                      ? "bg-[#376aed]"
                      : val.id === 1
                      ? "bg-[#22b07d]"
                      : val.id === 2
                      ? "bg-[#ff8700]"
                      : val.id === 3
                      ? "bg-[#32a7ed]"
                      : "bg-[#e76c5d]"
                  }`}
                >
                  {val.icon}
                </p>
                <div
                  className={`w-full h-27 flex justify-center ${
                    val.id === 5 ? "invisible" : "block"
                  }`}
                >
                  <p
                    className={`w-px h-full border ${
                      Theme === "Dark" ? "dark-border" : "light-border"
                    }`}
                  ></p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <p
                  className={`${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  }  font-medium text-[14px]`}
                >
                  {val.title}
                </p>
                <p className="text-[#9ba6b7] text-[14px]  font-normal">
                  {val.subtitle}
                </p>
                <p className="text-[#376aed] text-[13px]  font-bold">
                  By {val.by}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
