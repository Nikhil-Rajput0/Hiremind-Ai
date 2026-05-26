"use client";
import userContext from "@/app/contexts/UserContext";
import {
  BellIcon,
  DropletIcon,
  MoonIcon,
  Search,
  User2Icon,
} from "lucide-react";
import Image from "next/image";
import React, { useContext } from "react";
import { RiDropdownList } from "react-icons/ri";

function NavBarAdmin() {
  const { userData } = useContext(userContext);
  return (
    <div className="flex items-center border-b border-gray-700 py-[10.25px] px-3">
      <div className="flex-1 w-full">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <input
              id="search"
              type="search"
              placeholder="Search anything..."
              className="border border-gray-400 bg-[#1e293b] px-3 py-2 rounded-lg text-[12px] text-gray-200"
            />
            <label
              htmlFor="search"
              className="border border-gray-400 bg-[#1e293b] px-3 py-2 rounded-lg cursor-pointer"
            >
              <Search size={15} />
            </label>
          </div>
          <div className="flex gap-7 items-center border-r border-gray-400 h-8">
            <div>
              <BellIcon size={18} />
            </div>
            <div className="pr-7">
              <MoonIcon size={18} />
            </div>
          </div>
        </div>
      </div>
      <div className="w-40">
        <div className="pl-2 flex gap-2 items-center justify-center">
          <div className="rounded-full p-1 text-black">
            {userData.photo ? (
              <Image
                src={userData.photo}
                alt="User Profile"
                loading="lazy"
                width={30}
                height={30}
                className="rounded-full"
              />
            ) : (
              <User2Icon size={18} />
            )}
          </div>
          <div className="flex flex-col items-center">
            <h3 className="text-[12px] text-gray-200">Nikhil Rajput</h3>
            <h5 className="text-[8px] text-gray-300">Admin</h5>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NavBarAdmin;
