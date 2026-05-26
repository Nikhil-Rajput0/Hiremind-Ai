"use client";
import userContext from "@/app/contexts/UserContext";
import {
  BanIcon,
  FileText,
  MessageSquare,
  Mic,
  Shield,
  Tag,
  User,
  Users,
} from "lucide-react";
import { useContext } from "react";

function UsersCardItem() {
  const { allUsers } = useContext(userContext);

  const totalUsers = allUsers?.results ?? 0;

  const premiumUsers =
    allUsers?.user?.filter(
      ({ subscription, isLifetime }) =>
        subscription?.isActive === true || isLifetime === true,
    ) ?? [];

  const activeUser =
    allUsers?.user?.filter(({ isBanned }) => isBanned === false) ?? [];

  const newUser =
    allUsers?.user?.filter(
      ({ createdAt }) =>
        new Date(createdAt).getMonth() == new Date().getMonth(),
    ) ?? [];

  const bannedUser =
    allUsers?.user?.filter(({ isBanned }) => isBanned === true) ?? [];

  const userCardItems = [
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
      label: "Active Users",
      counting: activeUser.length,
      description: "15.3% From last month",
      gradientFrom: "from-green-300",
      gradientVia: "via-black",
      gradientTo: "to-green-400",
      bgColor: "bg-green-400",
    },
    {
      icon: <MessageSquare size={12} />,
      label: "Premium Users",
      counting: premiumUsers.length,
      description: "10.2% From last month",
      gradientFrom: "from-blue-300",
      gradientVia: "via-black",
      gradientTo: "to-blue-400",
      bgColor: "bg-blue-400",
    },
    {
      icon: <User size={12} />,
      label: "New Users(This Month)",
      counting: newUser.length,
      description: "18.7% From Last Month",
      gradientFrom: "from-orange-300",
      gradientVia: "via-black",
      gradientTo: "to-orange-400",
      bgColor: "bg-orange-400",
    },
    {
      icon: <BanIcon size={12} />,
      label: "Banned Users",
      counting: bannedUser.length,
      description: "8.6% From Last Month",
      gradientFrom: "from-red-300",
      gradientVia: "via-black",
      gradientTo: "to-red-400",
      bgColor: "bg-red-400",
    },
  ];

  return userCardItems;
}

export default UsersCardItem;
