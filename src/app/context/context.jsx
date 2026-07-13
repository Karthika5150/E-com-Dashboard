"use client";
import React, {
  useContext,
  createContext,
  useState,
  useRef,
  useEffect,
} from "react";
import { ThemeData } from "../data/data";

const ParentContext = createContext();

export default function Context({ children }) {
  const [Theme, setTheme] = useState("Light");
  const [ThemeBoolen, setThemeBoolen] = useState(false);
  const [ModelName, setModelName] = useState("Flat");
  const [Toggle, setToggle] = useState(false);
  const [Position, setPosition] = useState("Fixed");
  const [sideSub, setSideSub] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem("Theme");
    const BoolenFalse = localStorage.getItem("Boolen");
    const Model = localStorage.getItem("Model");

    if (theme) {
      setTheme(JSON.parse(theme));
    }

    if (BoolenFalse) {
      setThemeBoolen(JSON.parse(BoolenFalse));
    }

    if (Model) {
      setModelName(JSON.parse(Model));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("Theme", JSON.stringify(Theme));
    localStorage.setItem("Boolen", JSON.stringify(ThemeBoolen));
    localStorage.setItem("Model", JSON.stringify(ModelName));
  }, [Theme, ThemeBoolen, ModelName]);

  const handleTheme = (item) => {
    setTheme(item);
    setThemeBoolen(true);
  };

  const handleSelectTheme = (items) => {
    setTheme("Light");
    setThemeBoolen(false);
    setModelName(items);
  };

  const handleColorTheme = (item) => {
    setTheme(item);
  };

  const handleTopBar = (val) => {};

  const handleSidebarColor = (value) => {};

  const handleSidebarSize = (datas) => {};

  const handleLayout = (items) => {};

  const handleLayoutDirection = (val) => {};

  const handleToggle = () => {
    setToggle(!Toggle);
  };

  const handleSideSub = () => {
    setSideSub(!sideSub);
  };

  return (
    <>
      <ParentContext.Provider
        value={{
          Theme,
          setTheme,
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
          setPosition,
          Position,
          handleSideSub,
          setSideSub,
          sideSub,
        }}
      >
        {children}
      </ParentContext.Provider>
    </>
  );
}

export function useSearch() {
  return useContext(ParentContext);
}
