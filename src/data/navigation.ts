import {
  BarChart3,
  Box,
  Building2,
  CalendarDays,
  Handshake,
  LayoutGrid,
  LineChart,
  Plug,
  Target,
  UserSquare2,
  Activity,
  Settings,
} from "lucide-react";
import type { NavItem } from "@/types";

export const MAIN_NAV: NavItem[] = [
  {
    label: "Dashboard",
    href: "/",
    icon: LayoutGrid,
    title: "Sales Dashboard",
    subtitle: "Your sales performance, at a glance.",
  },
  {
    label: "Leads",
    href: "/leads",
    icon: Target,
    title: "Leads",
    subtitle: "Capture, qualify and convert your incoming prospects.",
  },
  {
    label: "Deals",
    href: "/deals",
    icon: Handshake,
    title: "Deals",
    subtitle: "Drag deals across stages to keep your pipeline moving.",
  },
  {
    label: "Contacts",
    href: "/contacts",
    icon: UserSquare2,
    title: "Contacts",
    subtitle: "Everyone you're talking to, all in one place.",
  },
  {
    label: "Accounts",
    href: "/accounts",
    icon: Building2,
    title: "Accounts",
    subtitle: "Track company health, revenue and open opportunities.",
  },
  {
    label: "Activities",
    href: "/activities",
    icon: Activity,
    title: "Activities",
    subtitle: "A complete timeline of calls, emails, meetings and notes.",
  },
  {
    label: "Calendar",
    href: "/calendar",
    icon: CalendarDays,
    title: "Calendar",
    subtitle: "Plan your meetings, demos and follow-ups.",
  },
  {
    label: "Reports",
    href: "/reports",
    icon: BarChart3,
    title: "Reports",
    subtitle: "Understand performance with real-time analytics.",
  },
  {
    label: "Forecast",
    href: "/forecast",
    icon: LineChart,
    title: "Revenue Forecast",
    subtitle: "Predict revenue with commit, best-case and pipeline views.",
  },
  {
    label: "Products",
    href: "/products",
    icon: Box,
    title: "Products",
    subtitle: "Your catalog, pricing and sales performance.",
  },
];

export const SECONDARY_NAV: NavItem[] = [
  {
    label: "Integrations",
    href: "/integrations",
    icon: Plug,
    title: "Integrations",
    subtitle: "Connect SalesFlow to the tools your team already uses.",
  },
];

const SETTINGS_NAV_ITEM: NavItem = {
  label: "Settings",
  href: "/settings",
  icon: Settings,
  title: "Settings",
  subtitle: "Manage your profile, notifications and workspace.",
};

export const ALL_NAV: NavItem[] = [...MAIN_NAV, ...SECONDARY_NAV, SETTINGS_NAV_ITEM];

export const USER = {
  name: "Alex Morgan",
  role: "Sales Manager",
};
