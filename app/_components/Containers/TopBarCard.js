"use client";
import { Eye } from "lucide-react";
import React, { useContext } from "react";
import { userInterviewData } from "../Temp/UserInterviewData";
import userContext from "@/app/contexts/UserContext";

function TopBarCard({ allInterviews, loadingData }) {
  const date = (date) => {
    return new Date(date).toLocaleString();
  };

  const duration = (startDate, endDate) => {
    const createdAt = new Date(startDate);
    const completedAt = new Date(endDate);

    const diffMs = completedAt - createdAt;

    const Minutes = Math.floor(diffMs / 60000);
    return Minutes;
  };

  if (loadingData) {
    return (
      <div className="hidden pt-13 inset-0 md:flex items-center justify-center pb-12 pt-12 gap-2">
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
            <th className="px-4 py-3 text-left font-medium">Type</th>
            <th className="px-4 py-3 text-left font-medium">Interview ID</th>
            <th className="px-4 py-3 text-left font-medium">User</th>
            <th className="px-4 py-3 text-left font-medium">Email</th>
            <th className="px-4 py-3 text-left font-medium">Date & Time</th>
            <th className="px-4 py-3 text-left font-medium">Duration</th>
            <th className="px-4 py-3 text-left font-medium">Score</th>
            <th className="px-4 py-3 text-left font-medium">Status</th>
            <th className="px-4 py-3 text-left font-medium">Action</th>
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {allInterviews?.interviews?.map((interviewData) => (
            <tr
              key={interviewData._id}
              className="border-b border-gray-800 hover:bg-[#1e293b]/50 transition-colors"
            >
              <td className="px-4 py-3 text-[13px] text-gray-300">
                {interviewData.interviewType}
              </td>
              <td className="px-4 py-3 text-[13px] text-blue-400">
                ID-{interviewData._id.slice(0, 5)}..
              </td>
              <td className="px-4 py-3 text-[13px] text-white">
                {interviewData?.user?.name}
              </td>
              <td className="px-4 py-3 text-[12px] text-gray-400">
                {interviewData?.user?.email}
              </td>
              <td className="px-4 py-3 text-[12px] text-gray-300">
                {date(interviewData.createdAt)}
              </td>
              <td className="px-4 py-3 text-[13px] text-orange-400 text-center">
                {duration(interviewData.createdAt, interviewData.completedAt)}m
              </td>
              <td className="px-4 py-3 text-center">
                <span className="bg-blue-500/10  text-blue-400 px-2 py-0.5 rounded text-[11px]">
                  {interviewData.totalScore}
                </span>
              </td>
              <td className="px-4 py-3">
                <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full text-[11px]">
                  {interviewData.status}
                </span>
              </td>
              <td className="px-4 py-3 text-center">
                <button className="border border-gray-600 p-1.5 rounded hover:border-gray-400 transition-colors text-gray-400 hover:text-white cursor-pointer">
                  <Eye size={12} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TopBarCard;
