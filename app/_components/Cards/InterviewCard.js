"use client";
import { MessageCircle, Shield, TagIcon } from "lucide-react";
import { useContext } from "react";
import TotalInterviews from "../InterviewsCollection/TotalInterviews";

export function useInterviewData() {
  const hrInterviews = <TotalInterviews dataType="hr" />;
  const technicalInterviews = <TotalInterviews dataType="technical" />;
  const strictInterviews = <TotalInterviews dataType="strict" />;

  const interviewsData = [
    {
      type: "Hr Interview",
      icon: <MessageCircle size={15} />,
      counting: hrInterviews,
      gradientFrom: "from-blue-300",
      gradientVia: "via-black",
      gradientTo: "to-blue-400",
      bgColor: "bg-blue-300",
      border: "border-blue-400",
      text: "text-blue-400",
    },
    {
      type: "Technical Interview",
      icon: <TagIcon size={15} />,
      counting: technicalInterviews,
      gradientFrom: "from-orange-300",
      gradientVia: "via-black",
      gradientTo: "to-orange-400",
      bgColor: "bg-orange-300",
      border: "border-orange-400",
      text: "text-orange-400",
    },
    {
      type: "Strict Interview",
      icon: <Shield size={15} />,
      counting: strictInterviews,
      gradientFrom: "from-red-300",
      gradientVia: "via-black",
      gradientTo: "to-red-400",
      bgColor: "bg-red-300",
      border: "border-red-400",
      text: "text-red-400",
    },
  ];

  return interviewsData;
}
