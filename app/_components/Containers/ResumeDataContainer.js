"use client";
import { useContext } from "react";
import BottomBarCard from "./BottomBarCard";
import ResumeTopBarCard from "./ResumeTopBarCard";
import userContext from "@/app/contexts/UserContext";

function ResumeDataContainer() {
  const { page, setPage } = useContext(userContext);
  const { loadingData } = useContext(userContext);
  const { allResumes } = useContext(userContext);
  return (
    <>
      <div>
        <ResumeTopBarCard allResumes={allResumes} loadingData={loadingData} />
      </div>
      <div className="bg-[#1e293b] w-full px-3 py-2 flex justify-between items-center text-[13px] font-semibold">
        <BottomBarCard
          allData={allResumes}
          page={page}
          setPage={setPage}
          type="Resumes"
          loadingData={loadingData}
        />
      </div>
    </>
  );
}

export default ResumeDataContainer;
