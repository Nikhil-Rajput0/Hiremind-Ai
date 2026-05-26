import React from "react";
import Complaints from "../Dashboard/Complaints";


function ComplaintsContainer() {
  return (
    <div className="flex flex-col gap-5 bg-[#1e293b] px-4 py-5 rounded-lg  h-full border border-gray-500">
      <div className="flex items-center justify-between">
        <p className="text-[12px]">Recent Complaints</p>
        <button className="text-[12px] text-blue-500 cursor-pointer hover:text-blue-600">
          View All
        </button>
      </div>
      <div className="overflow-y-scroll no-scrollbar">
        <Complaints />
      </div>
    </div>
  );
}

export default ComplaintsContainer;
