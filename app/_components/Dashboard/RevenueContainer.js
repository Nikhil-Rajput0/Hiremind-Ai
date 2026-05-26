"use client";
import { IndianRupee } from "lucide-react";
import React, { useContext } from "react";
import LineChart from "../ChartJs/LineChart";
import userContext from "@/app/contexts/UserContext";

function RevenueContainer() {
  const { allUsers } = useContext(userContext);
  return (
    <div className="bg-[#1e293b] px-4 py-5 rounded-lg flex flex-col h-full border border-gray-500">
      <div className="flex justify-between items-center">
        <p className="text-[12px]">Revenue Overview</p>
        <div className="bg-[#0f172a] py-1 px-3 text-gray-300 text-[10px] border border-gray-400 rounded-lg">
          <p>This Month ^</p>
        </div>
      </div>
      <div>
        <p className="flex items-center text-lg font-semibold">
          <IndianRupee size={18} />
          {(
            allUsers?.user
              ?.filter((user) => Array.isArray(user.paymentHistory))
              ?.flatMap((user) => user.paymentHistory)
              ?.reduce((acc, payment) => {
                const amount = Number(payment?.amount);
                return acc + (isNaN(amount) ? 0 : amount);
              }, 0) ?? 0
          ).toFixed(2)}
        </p>
      </div>
      <div>
        <p className="text-[10px] pt-1">
          <span className="text-green-500">16.6%</span> From last Month
        </p>
      </div>
      <div>
        <LineChart />
      </div>
    </div>
  );
}

export default RevenueContainer;
