"use client";
import { useComplaintsData } from "@/app/_components/Cards/ComplaintsCardItem";
import ComplaintsDataContainer from "@/app/_components/Containers/ComplaintsDataContainer";
import DashboardCards from "@/app/_components/Dashboard/DashboardCards";
import PreviousPage from "@/app/_components/Dashboard/PreviousPage";
import React from "react";

function Page() {
  const complaintsCardItems = useComplaintsData();
  return (
    <section className="p-4">
      <div className="flex flex-col gap-5">
        <div>
          <PreviousPage type="Complaints" />
        </div>

        <div className="grid grid-cols-5 items-center gap-3">
          <DashboardCards cardItems={complaintsCardItems} />
        </div>

        <div className="w-full  border border-gray-500 rounded-t-lg">
          <ComplaintsDataContainer />
        </div>
      </div>
    </section>
  );
}

export default Page;
