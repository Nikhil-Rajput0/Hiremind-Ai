"use client";
import React, { useContext } from "react";
import DoughnutChart from "../ChartJs/DoughnutChart";
import userContext from "@/app/contexts/UserContext";

function FeaturesContainer() {
  const { allUsers } = useContext(userContext);

  const totalInterviews =
    allUsers?.user
      ?.filter((user) => Array.isArray(user.interviews))
      .reduce((accumulator, currentUser) => {
        return accumulator + currentUser.interviews.length;
      }, 0) ?? 0;

  const interviews = (dataType) => {
    return (
      allUsers?.user?.reduce((accumulator, currentUser) => {
        const userData = Array.isArray(currentUser?.interviews)
          ? currentUser.interviews.filter(
              (interview) => interview?.interviewType === dataType,
            ).length
          : 0;

        return accumulator + userData;
      }, 0) ?? 0
    );
  };

  const hrInterview = interviews("hr");
  const technicalInterview = interviews("technical");
  const strictInterview = interviews("strict");

  const generatedResume =
    allUsers?.user
      ?.filter((user) => Array.isArray(user.resumes))
      .reduce((accumulator, currentUser) => {
        return accumulator + currentUser.resumes.length;
      }, 0) ?? 0;

  const totalFeatures = totalInterviews + generatedResume;
  const hrPercentage = ((hrInterview / totalFeatures) * 100).toFixed(2);
  const technicalPercentage = (
    (technicalInterview / totalFeatures) *
    100
  ).toFixed(2);
  const strictPercentage = ((strictInterview / totalFeatures) * 100).toFixed(2);
  const resumePercentage = ((generatedResume / totalFeatures) * 100).toFixed(2);

  return (
    <div className="bg-[#1e293b] px-4 py-5 rounded-lg flex flex-col h-full border border-gray-500">
      <div>
        <p className="text-[12px]">Top Feature Usage</p>
      </div>
      <div className="grid grid-cols-[1fr_1fr_0.25fr] items-center flex-1 h-auto w-auto">
        <div className="h-40 w-40">
          <DoughnutChart
            hrPercentage={hrInterview}
            technicalPercentage={technicalInterview}
            strictPercentage={strictInterview}
            resumePercentage={generatedResume}
          />
        </div>
        <div className="flex flex-col gap-4 text-gray-300">
          <div className="flex gap-1 items-center">
            <p className="h-2 w-2 rounded-xs bg-purple-700"></p>
            <p className="text-[10px]">Hr Interview</p>
          </div>
          <div className="flex gap-1 items-center">
            <p className="h-2 w-2 rounded-xs bg-orange-700"></p>
            <p className="text-[10px]">Technical Interview</p>
          </div>
          <div className="flex gap-1 items-center">
            <p className="h-2 w-2 rounded-xs bg-red-700"></p>
            <p className="text-[10px]">Strict Interview</p>
          </div>
          <div className="flex gap-1 items-center">
            <p className="h-2 w-2 rounded-xs bg-cyan-500"></p>
            <p className="text-[10px]">Resume Generator</p>
          </div>
        </div>
        <div className="text-[10px] text-gray-200 flex flex-col items-center gap-4">
          <p>{hrPercentage}%</p>
          <p>{technicalPercentage}%</p>
          <p>{strictPercentage}%</p>
          <p>{resumePercentage}%</p>
        </div>
      </div>
    </div>
  );
}

export default FeaturesContainer;
