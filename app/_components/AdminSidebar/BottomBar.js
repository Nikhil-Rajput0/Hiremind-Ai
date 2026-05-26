"use client";
import userContext from "@/app/contexts/UserContext";
import { User2Icon } from "lucide-react";
import Image from "next/image";
import React, { useContext } from "react";

function BottomBar() {
  const { userData } = useContext(userContext);
  return (
    <div className="border-t border-gray-700 py-4">
      <div className="pr-9 pl-2 flex gap-2 items-center justify-center">
        <div className="rounded-full p-2 text-black">
          {userData.photo ? (
            <Image
              src={userData.photo}
              alt="User Profile"
              loading="lazy"
              width={40}
              height={40}
              className="rounded-full"
            />
          ) : (
            <User2Icon />
          )}
        </div>
        <div className="flex flex-col gap-1 items-center">
          <h3 className="text-[14px] text-gray-200">
            {userData.name.includes("Nikhil") ? "Nikhil Rajput" : ""}
          </h3>
          <h5 className="text-[10px] text-gray-300">Admin</h5>
        </div>
      </div>
    </div>
  );
}

export default BottomBar;
