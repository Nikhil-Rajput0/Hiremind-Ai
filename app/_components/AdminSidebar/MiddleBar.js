"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { sidebarItems } from "../NavItems/sidebarItems";

function MiddleBar() {
  const pathname = usePathname();
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-1">
      <ul className="py-2">
        {sidebarItems.map((items) => {
          const isActive = pathname === items.href;

          return (
            <li
              key={items.label}
              className={`${isActive && "rounded-xl -translate-y-px bg-linear-to-r from-green-500/20 to-green-400/10 border border-green-400/30 shadow-lg"} rounded-xl transition-all duration-300`}
            >
              <Link
                href={items.href}
                className="flex justify-between items-center p-4 w-full text-gray-200"
              >
                <div className="flex gap-2">
                  {items.icon}
                  <span className="text-[14px]">{items.label}</span>
                </div>
                {isActive && (
                  <div className="h-2 w-2 rounded-full bg-green-400"></div>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default MiddleBar;
