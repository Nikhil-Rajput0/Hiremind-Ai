import React from "react";
import TopBarCard from "./TopBarCard";
import BottomBarCard from "./BottomBarCard";
import UserTopBarCard from "./UserTopBarCard";
import ComplaintTopBarCard from "./ComplaintTopCard";

function ComplaintsDataContainer() {
  return (
    <>
      <div>
        <ComplaintTopBarCard />
      </div>
      <div className="bg-[#1e293b] w-full px-3 py-2 flex justify-between items-center text-[13px] font-semibold">
        <BottomBarCard />
      </div>
    </>
  );
}

export default ComplaintsDataContainer;
