import { analyticsCardItems } from "@/app/_components/Cards/AnalyticsCardItems";
import { featuresCardItems } from "@/app/_components/Cards/FeaturesCard";
import ComplaintsDataContainer from "@/app/_components/Containers/ComplaintsDataContainer";
import DashboardCards from "@/app/_components/Dashboard/DashboardCards";
import FeaturesContainer from "@/app/_components/Dashboard/FeaturesContainer";
import PreviousPage from "@/app/_components/Dashboard/PreviousPage";
import RevenueContainer from "@/app/_components/Dashboard/RevenueContainer";
import UserContainer from "@/app/_components/Dashboard/UserContainer";
import React from "react";

function Page() {
  return (
    <section className="p-4">
      <div className="flex flex-col gap-5">
        <div>
          <PreviousPage type="Analytics Overview" />
        </div>

        <div className="grid grid-cols-5 items-center gap-3">
          <DashboardCards cardItems={analyticsCardItems} />
        </div>

        <div className="grid grid-cols-3 items-center gap-3">
          <UserContainer />
          <FeaturesContainer />
          <RevenueContainer />
        </div>

        <div className="grid grid-cols-5 items-center gap-3">
          <DashboardCards cardItems={featuresCardItems} />
        </div>

        <div className="grid grid-cols-3 items-center gap-3"></div>
      </div>
    </section>
  );
}

export default Page;
