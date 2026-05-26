import { IndianRupee } from "lucide-react";
import React from "react";
import LineChart from "../ChartJs/LineChart";

function UserContainer() {
  return (
    <div className="bg-[#1e293b] px-4 py-5 rounded-lg flex flex-col h-full gap-8  border border-gray-500 rounded-t-lg">
      <div className="flex justify-between items-center">
        <p className="text-[12px]">User Growth</p>
        <div className="bg-[#0f172a] py-1 px-3 text-gray-300 text-[10px] border border-gray-400 rounded-lg">
          <p>This Month ^</p>
        </div>
      </div>

      <div>
        <LineChart />
      </div>
    </div>
  );
}

export default UserContainer;
