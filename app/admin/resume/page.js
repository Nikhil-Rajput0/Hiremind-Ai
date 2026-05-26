"use client";
import { useResumeCardItems } from "@/app/_components/Cards/ResumeCardItems";
import ResumeDataContainer from "@/app/_components/Containers/ResumeDataContainer";
import DashboardCards from "@/app/_components/Dashboard/DashboardCards";
import PreviousPage from "@/app/_components/Dashboard/PreviousPage";
import React from "react";

function Page() {
  const cartItems = useResumeCardItems();
  return (
    <section className="p-4">
      <div className="flex flex-col gap-5">
        <PreviousPage type="Generated Resumes" />

        <div className="grid grid-cols-5 items-center gap-3">
          <DashboardCards cardItems={cartItems} />
        </div>

        <div className="w-full  border border-gray-500 rounded-t-lg">
          <ResumeDataContainer />
        </div>
      </div>
    </section>
  );
}

export default Page;
