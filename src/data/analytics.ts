import {
  ArrowRightLeft,
  CircleDollarSign,
  Clock,
  NotebookPen,
  PhoneCall,
  Send,
  Trophy,
  Users,
  Video,
  Percent,
  Gauge,
  Handshake,
} from "lucide-react";
import type { ActivityItem, ForecastSeries, Kpi } from "@/types";
import type { BarDatum } from "@/components/charts/BarChart";

/* ---------------- Reports ---------------- */
export const REPORT_KPIS: Kpi[] = [
  { id: "rk1", label: "Closed Revenue", value: 1.25, prefix: "$", suffix: "M", decimals: 2, delta: 22.4, compareLabel: "vs $1.02M last quarter", tone: "teal", icon: CircleDollarSign, series: [8, 10, 9, 14, 13, 18, 22, 21, 28] },
  { id: "rk2", label: "Conversion Rate", value: 32.1, suffix: "%", decimals: 1, delta: 5.6, compareLabel: "vs 30.4% last quarter", tone: "purple", icon: Percent, series: [20, 22, 21, 24, 23, 26, 27, 26, 30] },
  { id: "rk3", label: "Sales Cycle", value: 34, suffix: " days", delta: -6.2, compareLabel: "vs 36 days last quarter", tone: "blue", icon: Clock, series: [30, 28, 29, 26, 27, 24, 25, 22, 21] },
  { id: "rk4", label: "Quota Attainment", value: 72, suffix: "%", delta: 9.1, compareLabel: "vs 66% last quarter", tone: "amber", icon: Gauge, series: [40, 45, 44, 52, 55, 60, 63, 68, 72] },
];

export const MONTHLY_REVENUE: BarDatum[] = [
  { label: "Jan", primary: 120, secondary: 150 },
  { label: "Feb", primary: 160, secondary: 160 },
  { label: "Mar", primary: 210, secondary: 190 },
  { label: "Apr", primary: 260, secondary: 230 },
  { label: "May", primary: 330, secondary: 300 },
  { label: "Jun", primary: 290, secondary: 320 },
  { label: "Jul", primary: 380, secondary: 350 },
  { label: "Aug", primary: 420, secondary: 400 },
  { label: "Sep", primary: 470, secondary: 450 },
];

export const REVENUE_BY_SOURCE = [
  { label: "Website", value: 34, color: "#2dd4bf" },
  { label: "Referral", value: 26, color: "#60a5fa" },
  { label: "LinkedIn", value: 18, color: "#fbbf24" },
  { label: "Events", value: 12, color: "#a78bfa" },
  { label: "Outbound", value: 10, color: "#f87171" },
];

export const FUNNEL_STEPS = [
  { label: "Leads", value: 398, percent: 100 },
  { label: "Qualified", value: 214, percent: 54 },
  { label: "Proposal", value: 126, percent: 32 },
  { label: "Negotiation", value: 71, percent: 18 },
  { label: "Closed Won", value: 32, percent: 8 },
];

/* ---------------- Forecast ---------------- */
export const FORECAST_FULL: ForecastSeries = {
  labels: ["May", "Jun", "Jul", "Aug", "Sep", "Oct"],
  closedWon: [0.55, 0.95, 1.2, 1.8, 2.6, 3.72],
  forecast: [0.55, 0.9, 1.35, 1.7, 2.3, 3.3],
};

export const FORECAST_SCENARIOS = [
  { id: "commit", label: "Commit", amount: "$2.45M", description: "Deals you're confident will close", percent: 72, tone: "teal" as const },
  { id: "best", label: "Best Case", amount: "$3.72M", description: "Commit + likely upside deals", percent: 94, tone: "blue" as const },
  { id: "pipeline", label: "Full Pipeline", amount: "$4.85M", description: "Every open opportunity weighted", percent: 100, tone: "purple" as const },
];

export const QUARTERLY_FORECAST: BarDatum[] = [
  { label: "Q1", primary: 780, secondary: 750 },
  { label: "Q2", primary: 1050, secondary: 1000 },
  { label: "Q3", primary: 1380, secondary: 1400 },
  { label: "Q4", primary: 1640, secondary: 1700 },
];

export const FORECAST_BY_REP = [
  { id: "f1", name: "Alex Morgan", commit: 620000, bestCase: 780000, quota: 800000 },
  { id: "f2", name: "Jamie Lee", commit: 510000, bestCase: 640000, quota: 650000 },
  { id: "f3", name: "Taylor Smith", commit: 430000, bestCase: 590000, quota: 650000 },
  { id: "f4", name: "Jordan Patel", commit: 380000, bestCase: 520000, quota: 600000 },
  { id: "f5", name: "Casey Brown", commit: 310000, bestCase: 450000, quota: 680000 },
];

/* ---------------- Activities ---------------- */
export const ACTIVITY_TYPES = ["All", "Deals", "Calls", "Emails", "Meetings", "Notes"];

export const ACTIVITY_TYPE_MAP: Record<string, ActivityItem["type"][]> = {
  All: ["deal", "call", "email", "meeting", "note", "stage"],
  Deals: ["deal", "stage"],
  Calls: ["call"],
  Emails: ["email"],
  Meetings: ["meeting"],
  Notes: ["note"],
};

export const ACTIVITIES: ActivityItem[] = [
  { id: "ac1", day: "Today", type: "deal", title: "Won Deal", description: "TechVision Corp deal won · $55,000", time: "10:30 AM", icon: Trophy, tone: "green" },
  { id: "ac2", day: "Today", type: "call", title: "Call completed", description: "Discovery call with Sarah Johnson (Apex Corp) · 24 min", time: "09:15 AM", icon: PhoneCall, tone: "blue" },
  { id: "ac3", day: "Yesterday", type: "stage", title: "Stage Updated", description: "Stride Inc. moved to Proposal · $28,000", time: "04:40 PM", icon: ArrowRightLeft, tone: "amber" },
  { id: "ac4", day: "Yesterday", type: "meeting", title: "Demo held", description: "Product walkthrough with Vector Marketing team", time: "02:00 PM", icon: Video, tone: "red" },
  { id: "ac5", day: "Yesterday", type: "deal", title: "New Deal Created", description: "Apex Corp · Premium plan · $35,000", time: "11:20 AM", icon: Handshake, tone: "teal" },
  { id: "ac6", day: "May 10", type: "note", title: "Note Added", description: "Legal requested updated DPA — GlobalTech Solutions", time: "03:25 PM", icon: NotebookPen, tone: "purple" },
  { id: "ac7", day: "May 10", type: "meeting", title: "Team sync", description: "Weekly pipeline review with 5 attendees", time: "10:00 AM", icon: Users, tone: "blue" },
  { id: "ac8", day: "May 09", type: "email", title: "Email Sent", description: "Proposal email sent to BluePeak Industries", time: "05:10 PM", icon: Send, tone: "teal" },
  { id: "ac9", day: "May 09", type: "call", title: "Call completed", description: "Pricing negotiation with InnovateX · 38 min", time: "01:45 PM", icon: PhoneCall, tone: "green" },
];
