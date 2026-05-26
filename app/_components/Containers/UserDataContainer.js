"use client";
import React, { useContext } from "react";
import TopBarCard from "./TopBarCard";
import BottomBarCard from "./BottomBarCard";
import UserTopBarCard from "./UserTopBarCard";
import userContext from "@/app/contexts/UserContext";

function UserDataContainer() {
  const { allUsersData } = useContext(userContext);
  const { page, setPage } = useContext(userContext);
  const { loadingData } = useContext(userContext);

  return (
    <>
      <div>
        <UserTopBarCard allUsers={allUsersData} loadingData={loadingData} />
      </div>
      <div className="bg-[#1e293b] w-full px-3 py-2 flex justify-between items-center text-[13px] font-semibold">
        <BottomBarCard
          allData={allUsersData}
          page={page}
          setPage={setPage}
          type="Users"
        />
      </div>
    </>
  );
}

export default UserDataContainer;
