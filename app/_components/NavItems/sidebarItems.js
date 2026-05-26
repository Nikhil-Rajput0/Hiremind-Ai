import {
  BarChart3,
  CreditCard,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Settings,
  TriangleAlert,
  Users,
} from "lucide-react";

export const sidebarItems = [
  {
    href: "/admin",
    icon: <LayoutDashboard size={20} />,
    label: "Dashboard",
  },
  {
    href: "/admin/users",
    icon: <Users size={20} />,
    label: "Users",
  },
  {
    href: "/admin/interviews",
    icon: <MessageSquare size={20} />,
    label: "Interviews",
  },
  {
    href: "/admin/resume",
    icon: <FileText size={20} />,
    label: "Resume",
  },
  {
    href: "/admin/payments",
    icon: <CreditCard size={20} />,
    label: "Payments",
  },
  {
    href: "/admin/complaints",
    icon: <TriangleAlert size={20} />,
    label: "Complaints",
  },
  {
    href: "/admin/analytics",
    icon: <BarChart3 size={20} />,
    label: "Analytics",
  },
  {
    href: "/admin/settings",
    icon: <Settings size={20} />,
    label: "Settings",
  },
];
