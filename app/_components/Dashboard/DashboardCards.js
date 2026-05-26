import React from "react";
import AvatartCard from "./AvatartCard";

function DashboardCards({ cardItems = [] }) {
  return (
    <>
      {cardItems.map((items, i) => {
        return (
          <div
            key={i}
            className="p-3 pt-4 pb-4 flex items-start gap-3 bg-[#1e293b] rounded-lg border border-gray-500"
          >
            <AvatartCard items={items} />
            <div className="flex flex-col gap-1">
              <p className="text-[10px] text-gray-400">{items.label}</p>
              <p className="text-[14px] font-semibold">{items.counting}</p>
              <p className="text-[8px] text-gray-400">{items.description}</p>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default DashboardCards;
