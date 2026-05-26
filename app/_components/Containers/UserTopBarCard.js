"use client";
import { EyeIcon, User } from "lucide-react";
import { BsThreeDots } from "react-icons/bs";
import Image from "next/image";

function UserTopBarCard({ allUsers, loadingData }) {
  const getDate = function (date) {
    return new Date(date).toLocaleString();
  };

  if (loadingData) {
    return (
      <div className="hidden  inset-0 md:flex items-center justify-center pb-12 pt-12 gap-2">
        <h1>Loading..</h1>
        <div className="w-10 h-10 border-4 border-gray-300 border-t-green-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#0f172a] rounded-lg overflow-hidden">
      <table className="w-full">
        {/* Header */}
        <thead>
          <tr className="bg-[#1e293b] text-[12px] text-gray-400 uppercase">
            <th className="px-4 py-3 text-left font-medium">User</th>
            <th className="px-4 py-3 text-left font-medium">Email</th>
            <th className="px-4 py-3 text-left font-medium">Role</th>
            <th className="px-4 py-3 text-left font-medium">Plan</th>
            <th className="px-4 py-3 text-left font-medium">Joined On</th>
            <th className="px-4 py-3 text-left font-medium">Status</th>
            <th className="px-4 py-3 text-left font-medium">
              Total Interviews
            </th>
            <th className="px-4 py-3 text-left font-medium">Total Resumes</th>
            <th className="px-4 py-3 text-left font-medium">Action</th>
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {allUsers?.user?.map((data) => (
            <tr
              key={data?._id}
              className="border-b border-gray-800 hover:bg-[#1e293b]/50 transition-colors"
            >
              <td className="px-4 py-3 text-[12px] text-gray-300 flex items-center gap-2 ">
                <div>
                  {data?.photo ? (
                    <Image
                      src={data?.photo}
                      alt="User photo"
                      width={30}
                      height={30}
                      loading="lazy"
                      className="rounded-full"
                    />
                  ) : (
                    <User size={15} />
                  )}
                </div>
                <div>
                  <p className="text-[12px]">{data?.name}</p>
                  <p className="text-[10px] text-gray-300">
                    {data?.phone || <span>No Number</span>}
                  </p>
                </div>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300">
                <span>{data?.email.slice(0, 16)}..</span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300">
                <span>{data?.role}</span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300 text-center">
                <span
                  className={`${data.subscription?.isActive ? "text-red-500" : "text-gray-400"} `}
                >
                  {data?.subscription?.planName || <span>Free</span>}
                </span>
              </td>

              <td className="px-4 py-3 text-[10px] text-gray-300">
                <span>{getDate(data?.createdAt)}</span>
              </td>

              <td className="px-4 py-3">
                <span
                  className={`${data?.isBanned ? "bg-red-500/20 text-black" : "bg-green-500/20 text-green-400"} px-2 py-0.5 rounded-full text-[11px]`}
                >
                  {data?.isBanned ? <span>Banned</span> : <span>Active</span>}
                </span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300 text-center">
                <span>{data?.interviews?.length}</span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300 text-center">
                <span>{data?.resumes?.length}</span>
              </td>

              <td className="px-4 py-3 flex items-center gap-2">
                <button className="border border-gray-600 p-1.5 rounded hover:border-gray-400 transition-colors text-gray-400 hover:text-white cursor-pointer">
                  <EyeIcon size={15} />
                </button>
                <button className="border border-gray-600 p-1.5 rounded hover:border-gray-400 transition-colors text-gray-400 hover:text-white cursor-pointer">
                  <BsThreeDots />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTopBarCard;
