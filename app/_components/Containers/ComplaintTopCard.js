import React, { useContext } from "react";
import { EyeIcon, User } from "lucide-react";
import { BsThreeDots } from "react-icons/bs";
import { complaintData } from "../Temp/ComplaintData";
import userContext from "@/app/contexts/UserContext";
import Image from "next/image";

function ComplaintTopBarCard() {
  const { complaints } = useContext(userContext);
  const date = (date) => new Date(date).toDateString();
  return (
    <div className="w-full bg-[#0f172a] rounded-lg overflow-hidden">
      <table className="w-full">
        {/* Header */}
        <thead>
          <tr className="bg-[#1e293b] text-[12px] text-gray-400 uppercase">
            <th className="px-4 py-3 text-left font-medium">ID</th>
            <th className="px-4 py-3 text-left font-medium">User</th>
            <th className="px-4 py-3 text-left font-medium">Subject</th>
            <th className="px-4 py-3 text-left font-medium">Category</th>
            <th className="px-4 py-3 text-left font-medium">Status</th>
            <th className="px-4 py-3 text-left font-medium">Priority</th>
            <th className="px-4 py-3 text-left font-medium">Date</th>
            <th className="px-4 py-3 text-left font-medium">Action</th>
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {complaints?.support?.map((data) => (
            <tr
              key={data._id}
              className="border-b border-gray-800 hover:bg-[#1e293b]/50 transition-colors"
            >
              <td className="px-4 py-3 text-[12px] text-gray-300">
                <span>ID-{data._id.slice(0, 5)}..</span>
              </td>
              <td className="px-4 py-3 text-[12px] text-gray-300 flex items-center gap-2">
                <Image
                  src={data?.user?.photo || <User size={15} />}
                  alt="User pic"
                  width={30}
                  height={30}
                  className="rounded-full"
                />
                <div>
                  <p>{data?.user?.name}</p>
                  <p className="text-[10px] text-gray-300">
                    {data?.user?.email}
                  </p>
                </div>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300">
                <div className="flex flex-col">
                  <span>{data.subject}</span>
                  <span className="text-[10px] text-gray-400">
                    {data.message.slice(0, 28)}..
                  </span>
                </div>
              </td>

              <td className="px-4 py-3 text-[12px] text-green-500">
                <span>{data.subject.split(" ")[0]}</span>
              </td>

              <td className="px-4 py-3">
                <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full text-[11px]">
                  {data.status}
                </span>
              </td>

              <td className="px-4 py-3">
                <span className="bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full text-[11px]">
                  {data.priority || "High"}
                </span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300">
                <span>{date(data.createdAt)}</span>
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

export default ComplaintTopBarCard;
