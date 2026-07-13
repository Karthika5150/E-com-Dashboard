"use client";
import React, { useEffect, useState } from "react";
import {
  Search,
  X,
  ChevronDown,
  Sun,
  Moon,
  SunMoon,
  LayoutGrid,
  Bell,
  Maximize,
  Palette,
  Settings,
} from "lucide-react";
import Image from "next/image";
import Img1 from "../../../public/assets/user.jpg";
import Img2 from "../../../public/assets/us.svg";
import Img3 from "../../../public/assets/verify.svg";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  BodyFontStyle,
  ColorSchemeData,
  LanguageData,
  LayoutDirectionData,
  LayoutWidthData,
  NotificationData,
  SettingsBgClasses,
  SidenavSizeData,
  SideNavThemeData,
  ThemeDarkData,
  ThemeData,
  TopBarThemeData,
  TopNavClasses,
  TopSearchStyle,
  TopTextStyle,
} from "../data/data";
import { useSearch } from "../context/context";
import { Switch } from "@/components/ui/switch";

export default function Topnav() {
  const {
    Theme,
    handleTheme,
    handleSelectTheme,
    ThemeBoolen,
    ModelName,
    handleColorTheme,
    handleTopBar,
    handleSidebarColor,
    handleSidebarSize,
    handleLayout,
    handleLayoutDirection,
    handleToggle,
    Toggle,
    Position,
    setPosition,
  } = useSearch();

  const [search, setSearch] = useState("");

  const handleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <nav
      className={`w-[87%] px-6 ${TopNavClasses[ModelName]} fixed  h-[65px] flex justify-between items-center`}
    >
      <div className="flex items-center w-[35%] h-full gap-5">
        <div
          className={`py-2 rounded-[30px] px-3 relative ${TopSearchStyle[ModelName]} w-60 h-10 `}
        >
          <Search
            className={`size-4 ${
              Theme === "Dark" ? "dark-text" : TopTextStyle[ModelName]
            } absolute left-2 top-1/2 translate-y-[-50%]`}
          />
          <input
            placeholder="Quick search..."
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            name="search"
            style={{
              "::placeholder": {
                color: TopTextStyle[ModelName],
              },
            }}
            className={`outline-none text-[14px]  ${TopTextStyle[ModelName]}  placeholder:${TopTextStyle[ModelName]} font-normal absolute translate-y-[-50%] top-1/2 left-8`}
          />
          <X
            onClick={() => setSearch("")}
            className={`size-4 ${
              Theme === "Dark" ? "dark-text" : TopTextStyle[ModelName]
            } ${
              search.length > 0 ? "block" : "hidden"
            } absolute cursor-pointer right-2 top-1/2 translate-y-[-50%]`}
          />
        </div>
        <div className="flex gap-3">
          <div className="flex gap-2 items-center">
            <p
              className={`text-[14px] ${
                Theme === "Dark" ? "dark-text" : TopTextStyle[ModelName]
              } font-normal`}
            >
              Mega Menu
            </p>
            <ChevronDown className="text-[#687179] font-normal size-4" />
          </div>
          <div className="flex gap-2 items-center">
            <p
              className={`text-[14px] ${
                Theme === "Dark" ? "dark-text" : TopTextStyle[ModelName]
              } font-normal`}
            >
              Apps
            </p>
            <ChevronDown className="text-[#687179] font-normal size-4" />
          </div>
        </div>
      </div>

      <div className="flex gap-5 items-center justify-end w-1/2">
        <div className="flex gap-5 items-center">
          <div className="relative ">
            <Popover>
              <PopoverTrigger className="w-full flex items-center">
                <Sun
                  className={` ${
                    Theme === "Dark"
                      ? "hidden dark-text-sec"
                      : TopTextStyle[ModelName] || "block"
                  }  size-5 cursor-pointer`}
                />
                <Moon
                  className={` ${
                    Theme === "Dark"
                      ? "block dark-text-sec"
                      : TopTextStyle[ModelName] && "hidden"
                  } size-5 cursor-pointer`}
                />
              </PopoverTrigger>
              <PopoverContent
                className={`absolute z-11! w-44! right-[10%] translate-0! p-2!`}
              >
                <PopoverHeader>
                  <div className="w-full flex flex-col gap-1.5">
                    {ThemeDarkData.map((item) => (
                      <div
                        onClick={() => handleTheme(item.title)}
                        className={`w-full flex gap-3.5 items-center rounded-[4px] px-3 py-1 hover:bg-blue-50 cursor-pointer ${
                          BodyFontStyle[ModelName]
                        } ${item.title === Theme ? "bg-blue-50" : ""}`}
                        key={item.id}
                      >
                        <p className="font-medium text-[#4c4c5c]">
                          {item.icon}
                        </p>
                        <p className="text-[14px] text-[#4c4c5c]  font-medium">
                          {item.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </PopoverHeader>
              </PopoverContent>
            </Popover>
          </div>
          <div>
            <LayoutGrid
              className={`${
                Theme === "Dark"
                  ? "dark-text-sec"
                  : TopTextStyle[ModelName] || ""
              } size-5  cursor-pointer`}
            />
          </div>
          <div>
            <Popover>
              <PopoverTrigger className="size-5 flex items-center relative">
                <Bell
                  className={`${
                    Theme === "Dark" ? "dark-text-sec" : TopTextStyle[ModelName]
                  } size-5 cursor-pointer`}
                />
                <span className="size-4 text-white  font-medium rounded-full flex justify-center items-center bg-[#227d0b] text-[8px] absolute -top-3.5 -right-1">
                  {NotificationData.length}
                </span>
              </PopoverTrigger>
              <PopoverContent
                className={`absolute z-11! w-111! right-[10%] translate-0! min-h-55 overflow-y-auto ${
                  Theme === "Dark"
                    ? "bg-[#303030] dark-border"
                    : "light-border bg-white"
                }`}
              >
                <PopoverHeader>
                  <div className="w-full flex flex-col gap-1.5">
                    <div
                      className={`w-full flex justify-between py-1.5 items-center ${BodyFontStyle[ModelName]}`}
                    >
                      <p
                        className={` font-normal text-[14px] 
                           ${Theme === "Dark" ? "dark-text" : "light-text"}`}
                      >
                        Notifications
                      </p>
                      <p className="py-1 px-2 font-normal rounded-[20px] text-[#22b07d] bg-[#22b07d26]">
                        {NotificationData.length} Notifications
                      </p>
                    </div>

                    <p
                      className={`w-full h-px border border-dashed ${
                        Theme === "Dark" ? "dark-border" : "light-border"
                      }`}
                    ></p>

                    <div className="min-h-25 overflow-y-auto flex flex-col">
                      {NotificationData.map((item) => (
                        <div
                          key={item.id}
                          className={`px-4 py-2.5 rounded-[10px] flex items-center gap-5 `}
                        >
                          <div className="relative size-8">
                            <p className="size-8">
                              <Image
                                src={item.userImg}
                                alt="profile"
                                className="size-full object-cover rounded-full"
                              />
                            </p>
                            <p className="bg-[#32a7ed] size-4 rounded-full flex items-center justify-center absolute -top-2 -right-1 border border-white">
                              <Bell className="size-3 text-white" />
                            </p>
                          </div>
                          <div>
                            <p
                              className={` text-[14px]  flex min-w-1/2 gap-1 whitespace-nowrap`}
                            >
                              <span
                                className={`${
                                  Theme === "Dark" ? "dark-text" : "light-text"
                                } ${
                                  BodyFontStyle[ModelName]
                                } font-bold  inline-block`}
                              >
                                {item.user}
                              </span>
                              <span
                                className={`${
                                  Theme === "Dark"
                                    ? "dark-text-opc"
                                    : "light-text-opc"
                                } ${
                                  BodyFontStyle[ModelName]
                                } font-normal  inline-block `}
                              >
                                {item.comment}
                              </span>
                              <span
                                className={`${
                                  Theme === "Dark" ? "dark-text" : "light-text"
                                }  ${
                                  BodyFontStyle[ModelName]
                                } font-bold  inline-block`}
                              >
                                {item.title}
                              </span>
                            </p>
                            <span
                              className={`${
                                Theme === "Dark"
                                  ? "dark-text-opc"
                                  : "light-textopc"
                              } ${BodyFontStyle[ModelName]} font-bold `}
                            >
                              {item.min}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p
                      className={`w-full h-px border border-dashed ${
                        Theme === "Dark" ? "dark-border" : "light-border"
                      }`}
                    ></p>
                    <div className="w-full py-1.5 flex items-center justify-center cursor-pointer">
                      <p
                        className={`text-[14px]  font-medium underline underline-offset-2  ${
                          Theme === "Dark"
                            ? "dark-text decoration-[#aab8c5]"
                            : "light-text decoration-[#4c4c5c]"
                        } ${BodyFontStyle[ModelName]}`}
                      >
                        Read all messages
                      </p>
                    </div>
                  </div>
                </PopoverHeader>
              </PopoverContent>
            </Popover>
          </div>
          <div onClick={handleFullScreen}>
            <Maximize
              className={`${
                Theme === "Dark" ? "dark-text" : TopTextStyle[ModelName]
              } size-5  cursor-pointer`}
            />
          </div>
          <div>
            <Palette
              className={`${
                Theme === "Dark" ? "dark-text" : TopTextStyle[ModelName]
              } size-5  cursor-pointer`}
            />
          </div>
          <div className="size-5 relative">
            <Drawer
              swipeDirection="right"
              className="rounded-tl-none! rounded-bl-none!"
            >
              <DrawerTrigger>
                <Settings
                  className={`${
                    Theme === "Dark" ? "dark-text" : TopTextStyle[ModelName]
                  } size-5  cursor-pointer animate-rotate`}
                />
                <span className="size-1.5 bg-[#e76c5d] rounded-full animate-blink absolute -top-1 right-0"></span>
              </DrawerTrigger>
              <DrawerContent
                className={`fixed right-0 top-0 h-screen! w-full md:w-100! max-w-100! translate-y-0 `}
              >
                <DrawerHeader className={`p-0!`}>
                  <div
                    className={`${SettingsBgClasses[ModelName]} ${BodyFontStyle[ModelName]} h-27.25 w-full `}
                  >
                    <div className="size-full bg-[url(/assets/settings-bg.png)] p-5 flex justify-between items-center">
                      <div className="flex flex-col gap-1 w-[80%]">
                        <p className="text-[14px] text-white  font-bold ">
                          ADMIN CUSTOMIZER
                        </p>
                        <p className="text-[14px] text-white  font-normal">
                          Easily configure layout, styles, and preferences for
                          your admin interface.
                        </p>
                      </div>
                      <div className="size-10 cursor-pointer rounded-full bg-white/40 flex items-center justify-center">
                        <X className="size-5 text-white" />
                      </div>
                    </div>
                  </div>
                </DrawerHeader>

                <div className="w-full h-screen">
                  <div
                    className={` ${
                      Theme === "Dark" ? "bg-[#1b1c22]" : "bg-white"
                    } flex flex-col h-[620px] overflow-y-auto no-scrollbar`}
                  >
                    {/* Select Theme  */}

                    {ThemeData.map((item) => (
                      <div className="" key={item.id}>
                        <p
                          className={`text-[14px] pt-5 px-5  font-bold mb-5 ${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          } ${BodyFontStyle[ModelName]}`}
                        >
                          {item.title}
                        </p>

                        <div
                          className={`w-full grid grid-cols-2 gap-5 px-5 pb-5`}
                        >
                          {item.select.map((vals) => (
                            <div
                              key={vals.val}
                              className="cursor-pointer"
                              onClick={() => handleSelectTheme(vals.themeName)}
                            >
                              <div className={`w-full h-34 relative`}>
                                <Image
                                  src={vals.theme}
                                  alt="theme"
                                  className="size-full object-cover rounded-[6px]"
                                />
                                <p
                                  className={`absolute size-5 right-2  bottom-4 ${
                                    ModelName === vals.themeName
                                      ? "block"
                                      : "hidden"
                                  } ${
                                    Theme === "Dark"
                                      ? "opacity-40"
                                      : "opacity-60"
                                  } `}
                                >
                                  <Image
                                    src={Img3}
                                    alt="verification"
                                    className="size-full object-cover"
                                  />
                                </p>
                              </div>

                              <p
                                className={`text-[14px] w-full flex justify-center mt-2.5  font-medium ${
                                  BodyFontStyle[ModelName]
                                } ${
                                  Theme === "Dark"
                                    ? "dark-text-sec"
                                    : "light-text-sec"
                                }`}
                              >
                                {vals.themeName}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    <p
                      className={`${
                        Theme === "Dark" ? "dark-border" : "light-border"
                      } w-full h-px border border-dashed `}
                    ></p>

                    {/* colorscheme */}

                    {ColorSchemeData.map((item) => (
                      <div key={item.id}>
                        <p
                          className={`text-[14px] pt-5 px-5  font-bold mb-5 ${
                            BodyFontStyle[ModelName]
                          } ${Theme === "Dark" ? "dark-text" : "light-text"}`}
                        >
                          {item.title}
                        </p>

                        <div
                          className={`w-full grid ${
                            item.title === "Select Theme"
                              ? "grid-cols-2"
                              : "grid-cols-3"
                          } gap-5 px-5 pb-5`}
                        >
                          {item.select.map((vals) => (
                            <div
                              key={vals.val}
                              className="cursor-pointer"
                              onClick={() => handleColorTheme(vals.themeName)}
                            >
                              <div
                                className={`w-full ${
                                  item.title === "Select Theme"
                                    ? "h-34"
                                    : "h-21"
                                } relative`}
                              >
                                <Image
                                  src={vals.theme}
                                  alt="theme"
                                  className="size-full object-cover rounded-[6px]"
                                />
                                <p
                                  className={`absolute size-4 right-2  bottom-2 ${
                                    Theme === vals.themeName
                                      ? "block"
                                      : "hidden"
                                  } ${
                                    Theme === "Dark"
                                      ? "opacity-80"
                                      : "opacity-60"
                                  } `}
                                >
                                  <Image
                                    src={Img3}
                                    alt="verification"
                                    className="size-full object-cover"
                                  />
                                </p>
                              </div>

                              <p
                                className={`text-[14px] w-full flex justify-center mt-2.5  font-medium ${
                                  Theme === "Dark"
                                    ? "dark-text-sec"
                                    : "light-text-sec"
                                } ${BodyFontStyle[ModelName]}`}
                              >
                                {vals.themeName}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    <p
                      className={`${
                        Theme === "Dark" ? "dark-border" : "light-border"
                      } w-full h-px border border-dashed `}
                    ></p>

                    {/* Topbar color */}

                    {TopBarThemeData.map((item) => (
                      <div key={item.id}>
                        <p
                          className={`text-[14px] pt-5 px-5  font-bold mb-5 ${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          } ${BodyFontStyle[ModelName]}`}
                        >
                          {item.title}
                        </p>

                        <div
                          className={`w-full grid ${
                            item.title === "Select Theme"
                              ? "grid-cols-2"
                              : "grid-cols-3"
                          } gap-5 px-5 pb-5`}
                        >
                          {item.select.map((vals) => (
                            <div
                              key={vals.val}
                              className="cursor-pointer"
                              onClick={() => handleTopBar(vals.themeName)}
                            >
                              <div
                                className={`w-full ${
                                  item.title === "Select Theme"
                                    ? "h-34"
                                    : "h-21"
                                } relative`}
                              >
                                <Image
                                  src={vals.theme}
                                  alt="theme"
                                  className="size-full object-cover rounded-[6px]"
                                />
                                <p
                                  className={`absolute size-5 right-2  bottom-4 ${
                                    ModelName === vals.themeName
                                      ? "block"
                                      : "hidden"
                                  } ${
                                    Theme === "Dark"
                                      ? "opacity-40"
                                      : "opacity-60"
                                  } `}
                                >
                                  <Image
                                    src={Img3}
                                    alt="verification"
                                    className="size-full object-cover"
                                  />
                                </p>
                              </div>

                              <p
                                className={`text-[14px] w-full flex justify-center mt-2.5  font-medium ${
                                  Theme === "Dark"
                                    ? "dark-text-sec"
                                    : "light-text-sec"
                                } ${BodyFontStyle[ModelName]}`}
                              >
                                {vals.themeName}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    <p
                      className={`${
                        Theme === "Dark" ? "dark-border" : "light-border"
                      } w-full h-px border border-dashed `}
                    ></p>

                    {/* sidenavColor */}

                    {SideNavThemeData.map((item) => (
                      <div key={item.id}>
                        <p
                          className={`text-[14px] pt-5 px-5  font-bold mb-5 ${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          } ${BodyFontStyle[ModelName]}`}
                        >
                          {item.title}
                        </p>

                        <div
                          className={`w-full grid ${
                            item.title === "Select Theme"
                              ? "grid-cols-2"
                              : "grid-cols-3"
                          } gap-5 px-5 pb-5`}
                        >
                          {item.select.map((vals) => (
                            <div
                              key={vals.val}
                              className="cursor-pointer"
                              onClick={() => handleSidebarColor(vals.themeName)}
                            >
                              <div
                                className={`w-full ${
                                  item.title === "Select Theme"
                                    ? "h-34"
                                    : "h-21"
                                } relative`}
                              >
                                <Image
                                  src={vals.theme}
                                  alt="theme"
                                  className="size-full object-cover rounded-[6px]"
                                />
                                <p
                                  className={`absolute size-5 right-2  bottom-4 ${
                                    ModelName === vals.themeName
                                      ? "block"
                                      : "hidden"
                                  } ${
                                    Theme === "Dark"
                                      ? "opacity-40"
                                      : "opacity-60"
                                  } `}
                                >
                                  <Image
                                    src={Img3}
                                    alt="verification"
                                    className="size-full object-cover"
                                  />
                                </p>
                              </div>

                              <p
                                className={`text-[14px] w-full flex justify-center mt-2.5  font-medium ${
                                  Theme === "Dark"
                                    ? "dark-text-sec"
                                    : "light-text-sec"
                                } ${BodyFontStyle[ModelName]}`}
                              >
                                {vals.themeName}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    <p
                      className={`${
                        Theme === "Dark" ? "dark-border" : "light-border"
                      } w-full h-px border border-dashed `}
                    ></p>

                    {/* sidebar size */}

                    {SidenavSizeData.map((item) => (
                      <div key={item.id}>
                        <p
                          className={`text-[14px] pt-5 px-5  font-bold mb-5 ${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          } ${BodyFontStyle[ModelName]}`}
                        >
                          {item.title}
                        </p>

                        <div
                          className={`w-full grid ${
                            item.title === "Select Theme"
                              ? "grid-cols-2"
                              : "grid-cols-3"
                          } gap-5 px-5 pb-5`}
                        >
                          {item.select.map((vals) => (
                            <div
                              key={vals.val}
                              className="cursor-pointer"
                              onClick={() => handleSidebarSize(vals.themeName)}
                            >
                              <div
                                className={`w-full ${
                                  item.title === "Select Theme"
                                    ? "h-34"
                                    : "h-21"
                                } relative`}
                              >
                                <Image
                                  src={vals.theme}
                                  alt="theme"
                                  className="size-full object-cover rounded-[6px]"
                                />
                                <p
                                  className={`absolute size-5 right-2  bottom-4 ${
                                    ModelName === vals.themeName
                                      ? "block"
                                      : "hidden"
                                  } ${
                                    Theme === "Dark"
                                      ? "opacity-40"
                                      : "opacity-60"
                                  } `}
                                >
                                  <Image
                                    src={Img3}
                                    alt="verification"
                                    className="size-full object-cover"
                                  />
                                </p>
                              </div>

                              <p
                                className={`text-[14px] w-full flex justify-center mt-2.5  font-medium ${
                                  Theme === "Dark"
                                    ? "dark-text-sec"
                                    : "light-text-sec"
                                } ${BodyFontStyle[ModelName]}`}
                              >
                                {vals.themeName}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    <p
                      className={`${
                        Theme === "Dark" ? "dark-border" : "light-border"
                      } w-full h-px border border-dashed `}
                    ></p>

                    {/* Layout width */}

                    {LayoutWidthData.map((item) => (
                      <div key={item.id}>
                        <p
                          className={`text-[14px] pt-5 px-5  font-bold mb-5 ${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          } ${BodyFontStyle[ModelName]}`}
                        >
                          {item.title}
                        </p>

                        <div
                          className={`w-full grid ${
                            item.title === "Select Theme"
                              ? "grid-cols-2"
                              : "grid-cols-3"
                          } gap-5 px-5 pb-5`}
                        >
                          {item.select.map((vals) => (
                            <div
                              key={vals.val}
                              className="cursor-pointer"
                              onClick={() => handleLayout(vals.themeName)}
                            >
                              <div
                                className={`w-full ${
                                  item.title === "Select Theme"
                                    ? "h-34"
                                    : "h-21"
                                } relative`}
                              >
                                <Image
                                  src={vals.theme}
                                  alt="theme"
                                  className="size-full object-cover rounded-[6px]"
                                />
                                <p
                                  className={`absolute size-5 right-2  bottom-4 ${
                                    ModelName === vals.themeName
                                      ? "block"
                                      : "hidden"
                                  } ${
                                    Theme === "Dark"
                                      ? "opacity-40"
                                      : "opacity-60"
                                  } `}
                                >
                                  <Image
                                    src={Img3}
                                    alt="verification"
                                    className="size-full object-cover"
                                  />
                                </p>
                              </div>

                              <p
                                className={`text-[14px] w-full flex justify-center mt-2.5  font-medium ${
                                  Theme === "Dark"
                                    ? "dark-text-sec"
                                    : "light-text-sec"
                                } ${BodyFontStyle[ModelName]}`}
                              >
                                {vals.themeName}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    <p
                      className={`${
                        Theme === "Dark" ? "dark-border" : "light-border"
                      } w-full h-px border border-dashed `}
                    ></p>

                    {/* Layout Direction */}

                    {LayoutDirectionData.map((item) => (
                      <div key={item.id}>
                        <p
                          className={`text-[14px] pt-5 px-5  font-bold mb-5 ${
                            Theme === "Dark" ? "dark-text" : "light-text"
                          } ${BodyFontStyle[ModelName]}`}
                        >
                          {item.title}
                        </p>

                        <div
                          className={`w-full grid ${
                            item.title === "Select Theme"
                              ? "grid-cols-2"
                              : "grid-cols-3"
                          } gap-5 px-5 pb-5`}
                        >
                          {item.select.map((vals) => (
                            <div
                              key={vals.val}
                              className="cursor-pointer"
                              onClick={() =>
                                handleLayoutDirection(vals.themeName)
                              }
                            >
                              <div
                                className={`w-full ${
                                  item.title === "Select Theme"
                                    ? "h-34"
                                    : "h-21"
                                } relative`}
                              >
                                <Image
                                  src={vals.theme}
                                  alt="theme"
                                  className="size-full object-cover rounded-[6px]"
                                />
                                <p
                                  className={`absolute size-5 right-2  bottom-4 ${
                                    ModelName === vals.themeName
                                      ? "block"
                                      : "hidden"
                                  } ${
                                    Theme === "Dark"
                                      ? "opacity-40"
                                      : "opacity-60"
                                  } `}
                                >
                                  <Image
                                    src={Img3}
                                    alt="verification"
                                    className="size-full object-cover"
                                  />
                                </p>
                              </div>

                              <p
                                className={`text-[14px] w-full flex justify-center mt-2.5  font-medium ${
                                  Theme === "Dark"
                                    ? "dark-text-sec"
                                    : "light-text-sec"
                                } ${BodyFontStyle[ModelName]}`}
                              >
                                {vals.themeName}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    <p
                      className={`${
                        Theme === "Dark" ? "dark-border" : "light-border"
                      } w-full h-px border border-dashed `}
                    ></p>
                  </div>
                </div>

                <div
                  className={`${
                    Theme === "Dark" ? "bg-[#1b1c22]" : "bg-white"
                  }`}
                >
                  <div
                    className={`w-full flex justify-between p-5 ${BodyFontStyle[ModelName]}`}
                  >
                    <p
                      className={`text-[14px]  font-medium ${
                        Theme === "Dark" ? "dark-text" : "light-text"
                      }`}
                    >
                      Layout Position
                    </p>
                    <div className="flex gap-2">
                      <button
                        className={`w-auto px-2 py-1.5  text-white  font-medium text-[12px] rounded-[6px] cursor-pointer  "bg-[#ff8700]"`}
                        onClick={() => setPosition("Fixed")}
                      >
                        Fixed
                      </button>
                      <button
                        className={`w-auto px-2 py-1.5 bg-[#ff870026] text-[#ff8700]  font-medium text-[12px] rounded-[6px] cursor-pointer`}
                        onClick={() => setPosition("Scrollable")}
                      >
                        Scrollable
                      </button>
                    </div>
                  </div>

                  <p
                    className={`${
                      Theme === "Dark" ? "dark-border" : "light-border"
                    } w-full h-px border border-dashed `}
                  ></p>

                  <div
                    className={`p-5 flex justify-between ${BodyFontStyle[ModelName]}`}
                  >
                    <p
                      className={`text-[14px]  font-medium ${
                        Theme === "Dark" ? "dark-text" : "light-text"
                      }`}
                    >
                      Side bar User Info
                    </p>
                    <Switch
                      onClick={handleToggle}
                      className={`${Toggle ? "data-checked:bg-[#4b6cb7]" : ""}`}
                    />
                  </div>

                  <p
                    className={`${
                      Theme === "Dark" ? "dark-border" : "light-border"
                    } w-full h-px border border-dashed `}
                  ></p>

                  <div className={`flex gap-5 p-5 ${BodyFontStyle[ModelName]}`}>
                    <button className="bg-[#22b07d] w-1/2 py-3 text-white  font-medium rounded-[10px] cursor-pointer">
                      Buy Now
                    </button>
                    <button className="bg-[#e76c5d] w-1/2 py-3 text-white  font-medium rounded-[10px] cursor-pointer">
                      Reset
                    </button>
                  </div>
                </div>
              </DrawerContent>
            </Drawer>
          </div>

          <div className="flex items-center gap-2">
            <Popover>
              <PopoverTrigger className="size-10 cursor-pointer gap-2 flex items-center relative">
                <p className="size-4">
                  <Image
                    src={Img2}
                    alt="flag"
                    className="size-full object-cover rounded-full"
                  />
                </p>
                <p
                  className={`${
                    Theme === "Dark" ? "dark-text" : TopTextStyle[ModelName]
                  } text-[14px]  font-medium cursor-pointer`}
                >
                  EN
                </p>
              </PopoverTrigger>
              <PopoverContent
                className={`absolute z-11! w-33! right-[10%] translate-0! min-h-55 overflow-y-auto ${
                  Theme === "Dark"
                    ? "bg-[#303030] dark-border"
                    : "light light-border"
                }`}
              >
                <div className="p-0! flex flex-col">
                  {LanguageData.map((item) => (
                    <div
                      key={item.id}
                      className="w-full flex items-center gap-2 cursor-pointer px-2 py-1.5 hover:bg-white/10 rounded-[6px]"
                    >
                      <p className="size-5">
                        <Image
                          src={item.icon}
                          alt="flag"
                          className="size-full object-cover rounded-full"
                        />
                      </p>
                      <p
                        className={`text-[12px]  font-medium ${
                          Theme === "Dark" ? "dark-text" : "light-text"
                        }`}
                      >
                        {item.name}
                      </p>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <p className="w-px h-5 bg-[#687179]"></p>
        </div>

        <div className="flex gap-2 items-center">
          <p className="size-7 rounded-full">
            <Image
              src={Img1}
              alt="user-profile"
              className="size-full object-cover rounded-full"
            />
          </p>

          <div className="flex flex-col">
            <p
              className={`text-[14px] font-medium  ${
                Theme === "Dark" ? "dark-text-sec" : TopTextStyle[ModelName]
              }`}
            >
              David Dev
            </p>
            <p
              className={`text-[12px]  font-light ${
                Theme === "Dark" ? "dark-text" : TopTextStyle[ModelName]
              }`}
            >
              Admin Head
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
}
