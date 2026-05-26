"use client";
import { MessageCircle, Shield, TagIcon } from "lucide-react";
import React from "react";
import AvatartCard from "../Dashboard/AvatartCard";
import { useDashboardData } from "../Cards/DashboardCard";
import { useInterviewData } from "../Cards/InterviewCard";

function InterviewsCard() {
  const interviewTypes = useInterviewData();
  return (
    <div className="grid grid-cols-3">
      {interviewTypes?.map((types) => {
        return (
          <div
            key={types.type}
            className={`flex items-center gap-3 w-full px-3 py-2 border ${types.border} rounded bg-transparent`}
          >
            <AvatartCard items={types} />
            <div>
              <div className={`text-[14px] font-semibold ${types.text}`}>
                <h1>{types.type}</h1>
              </div>
              <div>
                <p className="text-[12px] text-gray-300">
                  <span>{types.counting}</span>
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default InterviewsCard;
