"use client";
import userContext from "@/app/contexts/UserContext";
import { FileText, MessageSquare, Mic, Shield, Tag, Users } from "lucide-react";
import { useContext } from "react";
import TotalInterviews from "../InterviewsCollection/TotalInterviews";

export function useDashboardData() {
  const { allUsers } = useContext(userContext);

  const totalUsers = allUsers?.results ?? 0;
  const totalInterviews =
    allUsers?.user
      ?.filter((user) => Array.isArray(user.interviews))
      .reduce((accumulator, currentUser) => {
        return accumulator + currentUser.interviews.length;
      }, 0) ?? 0;

  const hrInterviews = <TotalInterviews dataType="hr" />;
  const technicalInterviews = <TotalInterviews dataType="technical" />;
  const strictInterviews = <TotalInterviews dataType="strict" />;

  const generatedResume =
    allUsers?.user
      ?.filter((user) => Array.isArray(user.resumes))
      .reduce((accumulator, currentUser) => {
        return accumulator + currentUser.resumes.length;
      }, 0) ?? 0;

  const dashboardCardItems = [
    {
      icon: <Users size={12} />,
      label: "Total Users",
      counting: totalUsers,
      description: "12.5% From last month",
      gradientFrom: "from-blue-300",
      gradientVia: "via-black",
      gradientTo: "to-blue-400",
      bgColor: "bg-blue-400",
    },
    {
      icon: <Mic size={12} />,
      label: "Total Interviews",
      counting: totalInterviews,
      description: "15.3% From last month",
      gradientFrom: "from-green-300",
      gradientVia: "via-black",
      gradientTo: "to-green-400",
      bgColor: "bg-green-400",
    },
    {
      icon: <MessageSquare size={12} />,
      label: "Hr Interview",
      counting: hrInterviews,
      description: "10.2% From last month",
      gradientFrom: "from-blue-300",
      gradientVia: "via-black",
      gradientTo: "to-blue-400",
      bgColor: "bg-blue-400",
    },
    {
      icon: <Tag size={12} />,
      label: "Technical Interview",
      counting: technicalInterviews,
      description: "18.7% From Last Month",
      gradientFrom: "from-orange-300",
      gradientVia: "via-black",
      gradientTo: "to-orange-400",
      bgColor: "bg-orange-400",
    },
    {
      icon: <Shield size={12} />,
      label: "Strict Interviews",
      counting: strictInterviews,
      description: "8.6% From Last Month",
      gradientFrom: "from-red-300",
      gradientVia: "via-black",
      gradientTo: "to-red-400",
      bgColor: "bg-red-400",
    },
    {
      icon: <FileText size={12} />,
      label: "Resume Generated",
      counting: generatedResume,
      description: "14.4% From Last Month",
      gradientFrom: "from-green-300",
      gradientVia: "via-black",
      gradientTo: "to-green-400",
      bgColor: "bg-green-400",
    },
  ];

  return dashboardCardItems;
}
