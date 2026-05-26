import React from "react";
import DoughnutChart from "../ChartJs/DoughnutChart";

function RevenueByPlanCard() {
  return (
    <div className="bg-[#1e293b] px-4 py-5 gap-8 rounded-lg flex flex-col h-full  border border-gray-500">
      <div>
        <p className="text-[12px]">Revenue By Plan</p>
      </div>
      <div className="flex items-center justify-between">
        <div className="h-40 w-40">
          <DoughnutChart />
        </div>
        <div className="flex flex-col gap-3">
          <div className="text-[14px]">
            <p className="flex items-center gap-1">
              <span className="h-4 w-4 bg-purple-600"></span>
              <span>Premium Plan</span>
            </p>
            <p className="text-center text-[10px]">14,250.50</p>
          </div>
          <div className="text-[14px]">
            <p className="flex items-center gap-1">
              <span className="h-4 w-4 bg-blue-600"></span>
              <span>Pro Plan</span>
            </p>
            <p className="text-center text-[10px]">14,250.50</p>
          </div>
          <div className="text-[14px]">
            <p className="flex items-center gap-1">
              <span className="h-4 w-4 bg-orange-600"></span>
              <span>Basic Plan</span>
            </p>
            <p className="text-center text-[10px]">14,250.50</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RevenueByPlanCard;
