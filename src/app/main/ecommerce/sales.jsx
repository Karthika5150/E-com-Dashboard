import React, { useState } from "react";
import { ChevronRight, RefreshCw, ChevronLeft } from "lucide-react";
import { SalesReportData, SellingProduct } from "../../data/data";
import LineDahsedChart from "./line-chart";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CloudDownload } from "lucide-react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { useSearch } from "@/app/context/context";
import { LandingCardClasses } from "../../data/data";

export default function Sales() {
  // pagination funtionality

  const [currentPage, setCurrentPage] = useState(1);

  const { Theme, ModelName } = useSearch();

  const itemsPerpage = 7;

  const totalPages = Math.ceil(SellingProduct.length / itemsPerpage);

  const startIndex = (currentPage - 1) * itemsPerpage;
  const endIndex = startIndex + itemsPerpage;

  const displayData = SellingProduct.slice(startIndex, endIndex);

  return (
    <main className="w-full grid grid-cols-2 gap-5">
      <div className={`${LandingCardClasses[ModelName]} `}>
        <div className="w-full flex justify-between items-center p-5">
          <h6
            className={`${
              Theme === "Dark" ? "dark-text" : "light-text"
            } text-[16px] font-medium`}
          >
            Sales Reports <span className="text-[#9ba6b7]">(15622 orders)</span>
          </h6>

          <div className="w-auto p-2 h-8 ">
            <Tabs defaultValue="Today">
              <TabsList variant="line">
                {["Today", "Monthly", "Annual"].map((item, index) => (
                  <TabsTrigger
                    value={item}
                    key={index}
                    className="text-[14px] font-normal cursor-pointer text-[#9ba6b7] data-active:text-[#376aed] after:bg-[#376aed] hover:text-[#376aed]"
                  >
                    {item}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>

        <p
          className={`w-full h-px  border border-dashed ${
            Theme === "Dark" ? "dark-border" : "light-border"
          }`}
        ></p>

        <div className="w-full grid grid-cols-3 py-3">
          {SalesReportData.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-center items-center w-full"
            >
              <p
                className={`${
                  Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                } font-normal text-[14px]`}
              >
                {item.title}
              </p>

              <div className="w-full flex items-center gap-3 justify-center">
                <RefreshCw className="text-[#22b07d] size-4" />
                <p
                  className={`${
                    Theme === "Dark" ? "dark-text" : "light-text"
                  } text-[16px] font-normal`}
                >
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p
          className={`w-full h-px  border border-dashed ${
            Theme === "Dark" ? "dark-border" : "light-border"
          }`}
        ></p>

        <LineDahsedChart />
      </div>

      {/* top sell product */}

      <div className={`${LandingCardClasses[ModelName]} `}>
        <div className="w-full flex justify-between items-center p-5">
          <h6
            className={`${
              Theme === "Dark" ? "dark-text" : "light-text"
            } text-[16px] font-medium w-1/2`}
          >
            Top Selling Products
          </h6>

          <div className="w-1/2 flex gap-4 items-center justify-end">
            <div
              className={`w-22 py-2 px-2 h-8 flex gap-2 items-center rounded-[6px] border cursor-pointer ${
                Theme === "Dark"
                  ? "dark-border"
                  : "light-border shadow-md shadow-gray-50"
              }`}
            >
              <CloudDownload
                className={`size-4 ${
                  Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                }`}
              />
              <p className="text-[#9ba6b7] font-normal text-[14px]">
                export
              </p>
            </div>

            <div
              className={`w-22 py-2 px-2 h-8 flex gap-2 items-center rounded-[6px] border cursor-pointer ${
                Theme === "Dark"
                  ? "dark-border"
                  : "light-border shadow-md shadow-gray-50"
              }`}
            >
              <CloudDownload
                className={`size-4 ${
                  Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                }`}
              />
              <p
                className={`${
                  Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                } font-normal text-[14px]`}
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

        <div className="w-full">
          <Table>
            <TableBody>
              {displayData.map((item) => (
                <TableRow
                  key={item.id}
                  className={`px-5! py-3! ${
                    Theme === "Dark"
                      ? "hover:bg-white/10"
                      : "hover:bg-muted/50 "
                  }`}
                >
                  <TableCell className="font-normal px-5!">
                    <div className="flex items-center gap-4">
                      <p className="size-10">
                        <Image
                          src={item.product}
                          alt="product"
                          className="size-full object-cover"
                        />
                      </p>

                      <div className="flex flex-col">
                        <p
                          className={`font-normal  text-[14px] ${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          }`}
                        >
                          {item.name}
                        </p>
                        <p
                          className={`text-[13px] font-normal ${
                            Theme === "Dark"
                              ? "dark-text-sec"
                              : "light-text-sec"
                          }`}
                        >
                          By.{item.brand}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-normal">
                    <div>
                      <p
                        className={`font-normal  text-[14px] ${
                          Theme === "Dark" ? "dark-text" : "light-text"
                        }`}
                      >
                        {item.price}
                      </p>
                      <p
                        className={`font-normal  text-[13px] ${
                          Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                        }`}
                      >
                        Price
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="font-normal">
                    <div>
                      <p
                        className={`font-normal  text-[14px] ${
                          Theme === "Dark" ? "dark-text" : "light-text"
                        }`}
                      >
                        {item.quantity}
                      </p>
                      <p
                        className={`font-normal  text-[13px] ${
                          Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                        }`}
                      >
                        Quantity
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="font-normal">
                    <div>
                      <p
                        className={`font-normal text-[14px] ${
                          Theme === "Dark" ? "dark-text" : "light-text"
                        }`}
                      >
                        {item.total}
                      </p>
                      <p
                        className={`font-normal text-[13px] ${
                          Theme === "Dark" ? "dark-text-sec" : "light-text-sec"
                        }`}
                      >
                        Amount
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="font-normal">
                    <div>
                      <button
                        className={`w-auto py-1 px-2 font-bold text-[12px] rounded-[20px] ${
                          item.stock === "Low Stock"
                            ? "bg-[#ff870026] text-[#ff8700]"
                            : item.stock === "In Stock"
                            ? "bg-[#22b07d26] text-[#22b07d]"
                            : "bg-[#e76c5d26] text-[#e76c5d]"
                        }`}
                      >
                        {item.stock}
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="px-5 pt-5 flex justify-between items-center">
            <p className="text-[#9ba6b7] font-normal text-[15px] flex gap-1">
              Showing <span className="font-medium">1</span> to{" "}
              <span className="font-medium">6</span> of{" "}
              <span className="font-medium">{SellingProduct.length}</span>{" "}
              Prodcuts
            </p>

            <div className="flex items-center gap-3">
              <p
                className={`size-[30px] rounded-[6px] ${
                  Theme === "Dark"
                    ? "bg-[#1b1c22] border-white/10"
                    : "bg-white border-[#9ba6b7]"
                } flex items-center justify-center border`}
              >
                <ChevronLeft className="size-5 text-[#9ba6b7]" />
              </p>

              <div className="flex gap-2">
                <div className="size-7.5 rounded-[6px] border border-[#376aed] bg-[#376aed]">
                  <p className="bg-[linear-gradient(180deg,rgba(255,255,255,0.3),rgba(255,255,255,0))] text-[14px] font-medium text-white flex items-center justify-center size-full">
                    1
                  </p>
                </div>
                <div className="size-7.5 rounded-[6px] border border-[#376aed] bg-[#376aed]">
                  <p className="bg-[linear-gradient(180deg,rgba(255,255,255,0.3),rgba(255,255,255,0))] text-[14px] font-medium text-white flex items-center justify-center size-full">
                    {totalPages}
                  </p>
                </div>
              </div>

              <p
                className={`size-[30px] rounded-[6px] ${
                  Theme === "Dark"
                    ? "bg-[#1b1c22] border-white/10"
                    : "bg-white border-[#9ba6b7]"
                } flex items-center justify-center border`}
              >
                <ChevronRight className="size-5 text-[#9ba6b7]" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
