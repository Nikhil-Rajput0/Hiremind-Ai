"use client";
import userContext from "@/app/contexts/UserContext";
import { BanIcon, CircleCheck, Clock, Eye, MessageCircle } from "lucide-react";
import { useContext } from "react";

export function useComplaintsData() {
  const { complaints } = useContext(userContext);

  const supportStatus = (type) =>
    complaints?.support?.filter((support) => support.status === type) || [];

  const pendingSupport = supportStatus("pending");
  const inProgress = supportStatus("in-progress");
  const resolvedSupport = supportStatus("resolved");

  const complaintsCardItems = [
    {
      icon: <MessageCircle size={12} />,
      label: "Total Complaints",
      counting: complaints?.results || 0,
      description: "12.5% From last month",
      gradientFrom: "from-purple-300",
      gradientVia: "via-black",
      gradientTo: "to-purple-400",
      bgColor: "bg-purple-400",
    },
    {
      icon: <Clock size={12} />,
      label: "Pending",
      counting: pendingSupport.length || 0,
      description: "15.3% From last month",
      gradientFrom: "from-orange-300",
      gradientVia: "via-black",
      gradientTo: "to-orange-400",
      bgColor: "bg-orange-400",
    },
    {
      icon: <Eye size={12} />,
      label: "In Progress",
      counting: inProgress.length || 0,
      description: "10.2% From last month",
      gradientFrom: "from-blue-300",
      gradientVia: "via-black",
      gradientTo: "to-blue-400",
      bgColor: "bg-blue-400",
    },
    {
      icon: <CircleCheck size={12} />,
      label: "Resolved",
      counting: resolvedSupport.length || 0,
      description: "18.7% From Last Month",
      gradientFrom: "from-green-300",
      gradientVia: "via-black",
      gradientTo: "to-green-400",
      bgColor: "bg-green-400",
    },
    {
      icon: <BanIcon size={12} />,
      label: "Closed",
      counting: "12",
      description: "8.6% From Last Month",
      gradientFrom: "from-red-300",
      gradientVia: "via-black",
      gradientTo: "to-red-400",
      bgColor: "bg-red-400",
    },
  ];

  return complaintsCardItems;
}
