"use client";
import UsersCardItem from "@/app/_components/Cards/UsersCardItem";
import UserDataContainer from "@/app/_components/Containers/UserDataContainer";
import DashboardCards from "@/app/_components/Dashboard/DashboardCards";
import PreviousPage from "@/app/_components/Dashboard/PreviousPage";
import React from "react";

function Page() {
  const userCardItems = UsersCardItem();
  return (
    <section className="p-4">
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <PreviousPage type="Users" />
          <button className="flex items-center bg-purple-500/50 text-[12px] px-2 py-2 gap-1 rounded">
            + Add New User
          </button>
        </div>

        <div className="grid grid-cols-5 items-center gap-3">
          <DashboardCards cardItems={userCardItems} />
        </div>

        <div className="w-full border border-gray-500 rounded-t-lg">
          <UserDataContainer />
        </div>
      </div>
    </section>
  );
}

export default Page;
