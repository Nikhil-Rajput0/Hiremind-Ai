"use client";
import InterviewsCard from "@/app/_components/AdminInterviews/InterviewsCard";
import PreviousPage from "@/app/_components/Dashboard/PreviousPage";
import Link from "next/link";
import React from "react";
import { BiRightArrow } from "react-icons/bi";
import DataContainer from "@/app/_components/Containers/DataContainer";

function Page() {
  return (
    <section className="p-4">
      <div className="flex flex-col gap-5">
        <PreviousPage type="Interviews" />
        <div>
          <InterviewsCard />
        </div>
        <div className="w-full border border-gray-500 rounded-t-lg">
          <DataContainer />
        </div>
      </div>
    </section>
  );
}

export default Page;
