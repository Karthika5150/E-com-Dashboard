"use client";
import React from "react";
import { useSearch } from "../context/context";

export default function page() {
  const { setSideSub, sideSub } = useSearch();

  return (
    <main className={`w-auto ${sideSub ? "ml-[5%]" : "ml-[13%]"} flex`}></main>
  );
}
