"use client";
import React, { useContext } from "react";
import TopBarCard from "./TopBarCard";
import BottomBarCard from "./BottomBarCard";
import userContext from "@/app/contexts/UserContext";

function DataContainer() {
  const { allInterviews } = useContext(userContext);
  const { page, setPage } = useContext(userContext);
  const { loadingData } = useContext(userContext);
  return (
    <>
      <div>
        <TopBarCard allInterviews={allInterviews} loadingData={loadingData} />
      </div>
      <div className="bg-[#1e293b] w-full px-3 py-2 flex justify-between items-center text-[13px] font-semibold">
        <BottomBarCard
          allData={allInterviews}
          page={page}
          setPage={setPage}
          loadingData={loadingData}
          type="Interviews"
        />
      </div>
    </>
  );
}

export default DataContainer;
