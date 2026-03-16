"use client";
import React from "react";
import { usePathname } from "next/navigation";
export default function Breadcrumb() {
 const pathname = usePathname();
 const section = pathname.split("/").pop() ?? "";
 const sectionLabel = section.charAt(0).toUpperCase() + section.slice(1);
 return (
   <span className="text-secondary">
     &gt; {sectionLabel}
   </span>
);}
