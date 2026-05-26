"use client";
import userContext from "@/app/contexts/UserContext";
import { Download, Eye, FileText, Star, Users } from "lucide-react";
import { useContext } from "react";

export function useResumeCardItems() {
  const { allUsers } = useContext(userContext);

  const toatlGeneratedResume =
    allUsers?.user
      ?.filter((user) => Array.isArray(user.resumes))
      .reduce((accumulator, currentUser) => {
        return accumulator + currentUser.resumes.length;
      }, 0) ?? 0;

  const avgAtsScore =
    allUsers?.user
      ?.filter((user) => Array.isArray(user?.resumes))
      .reduce((accumulator, currentUser) => {
        const userResumes = currentUser.resumes || [];
        const totalAtsScore = userResumes.reduce(
          (sum, resume) => Math.max(sum, resume.score) || 0,
          0,
        );
        return accumulator + totalAtsScore;
      }, 0) /
    (allUsers?.user?.filter((user) => Array.isArray(user?.resumes)).length ||
      1);

  const resumeCardItems = [
    {
      icon: <FileText size={12} />,
      label: "Total Resumes",
      counting: toatlGeneratedResume,
      description: "12.5% From last month",
      gradientFrom: "from-blue-300",
      gradientVia: "via-black",
      gradientTo: "to-blue-400",
      bgColor: "bg-blue-400",
    },
    {
      icon: <Download size={12} />,
      label: "Downloaded",
      counting: toatlGeneratedResume,
      description: "15.3% From last month",
      gradientFrom: "from-green-300",
      gradientVia: "via-black",
      gradientTo: "to-green-400",
      bgColor: "bg-green-400",
    },
    {
      icon: <Eye size={12} />,
      label: "Viewed",
      counting: toatlGeneratedResume,
      description: "10.2% From last month",
      gradientFrom: "from-blue-300",
      gradientVia: "via-black",
      gradientTo: "to-blue-400",
      bgColor: "bg-blue-400",
    },
    {
      icon: <Star size={12} />,
      label: "Avg. ATS Score",
      counting: `${Math.round(avgAtsScore).toFixed(2)}%`,
      description: "18.7% From Last Month",
      gradientFrom: "from-orange-300",
      gradientVia: "via-black",
      gradientTo: "to-orange-400",
      bgColor: "bg-orange-400",
    },
    {
      icon: <Users size={12} />,
      label: "Unique Users",
      counting: allUsers?.user?.length || 0,
      description: "8.6% From Last Month",
      gradientFrom: "from-purple-300",
      gradientVia: "via-black",
      gradientTo: "to-purple-400",
      bgColor: "bg-purple-400",
    },
  ];

  return resumeCardItems;
}
