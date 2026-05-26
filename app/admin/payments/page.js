import { paymentCardItems } from "@/app/_components/Cards/PaymentCardItems";
import PaymentDataContainer from "@/app/_components/Containers/PaymentDataContainer";
import PaymentMethodCard from "@/app/_components/Containers/PaymentMethodCard";
import RevenueByPlanCard from "@/app/_components/Containers/RevenueByPlanCard";
import DashboardCards from "@/app/_components/Dashboard/DashboardCards";
import PreviousPage from "@/app/_components/Dashboard/PreviousPage";
import RevenueContainer from "@/app/_components/Dashboard/RevenueContainer";
import React from "react";

function Page() {
  return (
    <section className="p-4">
      <div className="flex flex-col gap-5">
        <PreviousPage type="Payments" />

        <div className="grid grid-cols-5 items-center gap-3">
          <DashboardCards cardItems={paymentCardItems} />
        </div>

        <div className="grid grid-cols-3 items-center gap-3">
          <RevenueContainer />
          <RevenueByPlanCard />
          <PaymentMethodCard />
        </div>

        <div className="w-full  border border-gray-500 rounded-t-lg">
          <PaymentDataContainer />
        </div>
      </div>
    </section>
  );
}

export default Page;
