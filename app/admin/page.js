"use client";
import React from "react";
import DashboardCards from "../_components/Dashboard/DashboardCards";
import RevenueContainer from "../_components/Dashboard/RevenueContainer";
import FeaturesContainer from "../_components/Dashboard/FeaturesContainer";
import ComplaintsContainer from "../_components/Containers/ComplaintsContainer";
import { useDashboardData } from "../_components/Cards/DashboardCard";

function Page() {
  const cartData = useDashboardData();
  return (
    <section className="p-4 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="">
          <h1 className="text-[20px] text-gray-100">Dashboard Overview</h1>
          <p className="text-[10px] text-gray-400 font-light">
            Welcome Back, Admin! Here&apos;s what&apos; happening with HireMind
            Ai
          </p>
        </div>
        <div>
          <input type="date" />
        </div>
      </div>
      <div className="grid grid-cols-6 items-center gap-3">
        <DashboardCards cardItems={cartData} />
      </div>
      <div className="grid grid-cols-3 items-center gap-3">
        <RevenueContainer />
        <FeaturesContainer />
        <ComplaintsContainer />
      </div>
    </section>
  );
}

export default Page;
