"use client";
import React, { useState } from "react";
import Image from "next/image";
import Img1 from "../../../public/assets/user.jpg";
import {
  PanelLeftDashed,
  PanelRightDashed,
  Gauge,
  ChevronDown,
} from "lucide-react";
import { BodyFontStyle, NavData, SideBarLogoData } from "../data/data";
import Link from "next/link";
import { useSearch } from "../context/context";
import { ColorClasses } from "../data/data";
import { IoMdRadioButtonOn } from "react-icons/io";
import { LuSettings } from "react-icons/lu";

export default function Sidenav() {
  // const [showSubTitle, setShowSubTitle] = useState([]);
  // const [showType, setShowTYpe] = useState([]);
  const [activeMenu, setActiveMenu] = useState([]);
  const [activeSubMenu, setActiveSubMenu] = useState([]);
  const [activeNav, setActiveNav] = useState(false);
  const {
    Theme,
    ModelName,
    Toggle,
    Position,
    setSideSub,
    sideSub,
    handleSideSub,
  } = useSearch();

  const handleShowSub = (items) => {
    if (activeMenu === items.id) {
      setActiveMenu(null);
    } else {
      setActiveMenu(items.id);
    }
    setActiveSubMenu(null);
  };

  const handleShowType = (items) => {
    if (activeSubMenu === items.id) {
      setActiveSubMenu(null);
      setActiveNav(true);
    } else {
      setActiveSubMenu(items.id);
    }
  };

  return (
    <nav
      className={` ${
        sideSub ? "w-[5%]" : "w-[13%]"
      } transition-all duration-300 linear text-[16px] text-white  ${
        ModelName === "Mono" || "Silver" ? "" : "border-r"
      } ${
        Theme === "Dark"
          ? "bg-[#1b286e1a] border-white/5"
          : ColorClasses[ModelName] || "bg-[rgba(255,255,255,0.1)] border-white"
      } ${
        ModelName === "SaaS" ? "ml-5 my-5 rounded-[10px] h-[96%]" : "h-screen"
      } sticky top-0`}
    >
      <div
        className={`w-full flex justify-between items-center p-4 h-[65px]  ${
          ModelName === "Mono"
            ? "bg-[#3d5d94] border-r border-[#3d5d94]"
            : ModelName === "Silver"
            ? "bg-[#3d4552]"
            : "bg-transaparent"
        }`}
      >
        <div
          className={`w-full flex justify-center ${
            sideSub ? "block" : "hidden"
          }`}
        >
          <p className="size-7">
            <img
              src="/assets/logo-sm.png"
              alt="logo"
              className="size-full object-cover"
            />
          </p>
        </div>
        <p className={`w-25 ${sideSub ? "hidden" : "block"}`}>
          <img
            src={SideBarLogoData[ModelName]}
            alt="logo"
            className="size-full object-cover"
          />
        </p>
        <p
          className={` ${sideSub ? "hidden" : "block"}`}
          onMouseEnter={handleSideSub}
          // onMouseLeave={() => setSideSub(false)}
        >
          <IoMdRadioButtonOn
            className={`size-full cursor-pointer text-[#8495ab]`}
          />
        </p>
      </div>

      <div
        className={`w-full bg-[url('/assets/user-bg.svg')] bg-cover bg-center h-auto p-5 flex justify-between items-center  ${
          Toggle ? "block mt-5" : "hidden"
        }`}
      >
        <div>
          <p className="size-8">
            <img
              src="/assets/user.jpg"
              alt="user"
              className="size-full object-cover rounded-full"
            />
          </p>

          <p
            className={`${BodyFontStyle[ModelName]} text-[14px] font-medium ${
              Theme === "Dark" ? "text-[#cedfd6] " : "text-[#475Aa3]"
            }`}
          >
            David Dev
          </p>

          <p
            className={`${BodyFontStyle[ModelName]} text-[12px] font-normal ${
              Theme === "Dark" ? "text-[#7a8ea7]" : "text-[#4c4c4c]"
            }`}
          >
            Creative Director
          </p>
        </div>

        <div>
          <LuSettings
            className={`${
              Theme === "Dark" ? "text-[#7a8ea7]" : "text-[#4c4c4c]"
            } size-5 cursor-pointer`}
          />
        </div>
      </div>

      <div
        className={`w-full flex flex-col mt-1 h-[92.5%] p-4 overflow-y-auto no-scrollbar`}
      >
        {NavData.map((items) => (
          <div key={items.id}>
            <p
              className={`text-[12px] font-momo font-normal text-gray-500 ${
                sideSub ? "hidden" : "block"
              }`}
            >
              {items.Title}
            </p>

            <div className="w-full flex-col flex my-2">
              <div className="w-full flex justify-between">
                <div className="w-full flex flex-col gap-1.5 ">
                  {items.sub.map((item, index) => (
                    <div className={`flex flex-col`} key={index}>
                      <div
                        className={`flex ${
                          sideSub ? "justify-center" : "justify-between"
                        } items-center group hover:bg-[#262d38] p-2 rounded-lg `}
                        onClick={() => handleShowSub(item)}
                      >
                        <div className="flex gap-3 items-center">
                          <Gauge
                            className={`${
                              Theme === "Dark"
                                ? "dark-text-sec"
                                : "light-text-sec"
                            } group-hover:text-white font-momo size-4`}
                          />
                          <p
                            className={`${
                              Theme === "Dark"
                                ? "dark-text-sec"
                                : "light-text-sec"
                            } ${
                              sideSub ? "hidden" : "block"
                            } group-hover:text-white  text-[14px] font-medium`}
                          >
                            {item.title}
                          </p>
                        </div>
                        {item.subTitle.length ? (
                          <ChevronDown
                            className={`${
                              Theme === "Dark"
                                ? "dark-text-sec"
                                : "light-text-sec"
                            } ${
                              sideSub ? "hidden" : "block"
                            } group-hover:text-white size-4 ${
                              activeMenu === item.id ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        ) : null}
                      </div>

                      <div
                        className={`flex flex-col gap-0.5 overflow-hidden transition-all duration-500 ${
                          activeMenu === item.id
                            ? "max-h-[500px] opacity-100"
                            : "opacity-0 max-h-0"
                        } `}
                      >
                        {item.subTitle.length === 0
                          ? ""
                          : item.subTitle.map((val, index) => (
                              <div
                                className="flex gap-5 items-center p-2 group"
                                key={`${item.title}-${val.id}-${index}`}
                                onClick={() => handleShowType(val)}
                              >
                                <div className="flex justify-between items-center gap-5 w-full cursor-pointer ">
                                  <Link
                                    href=""
                                    className="flex items-center gap-3"
                                  >
                                    <Gauge
                                      className={`${
                                        Theme === "Dark"
                                          ? "dark-text-sec"
                                          : "light-text-sec"
                                      } font-momo size-4 invisible`}
                                    />
                                    <span
                                      className={`${
                                        activeNav && activeSubMenu === val.id
                                          ? "text-black"
                                          : "text-[#687179]"
                                      } ${
                                        sideSub ? "hidden" : "block"
                                      } group-hover:text-black text-[14px] font-medium`}
                                    >
                                      {val.title}
                                    </span>
                                  </Link>

                                  <ChevronDown
                                    className={`${
                                      Theme === "Dark"
                                        ? "dark-text-sec"
                                        : "light-text-sec"
                                    } ${
                                      sideSub ? "hidden" : "block"
                                    } group-hover:text-white size-4 invisible`}
                                  />
                                </div>

                                {val.type?.length > 0 ? (
                                  <ChevronDown
                                    className={`text-[#687179] group-hover:text-black size-5 ${
                                      activeSubMenu === val.id
                                        ? "rotate-180"
                                        : "rotate-0"
                                    }`}
                                  />
                                ) : (
                                  ""
                                )}
                              </div>
                            ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p></p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </nav>
  );
}
