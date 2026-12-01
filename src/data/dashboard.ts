import {
  CircleDollarSign,
  Handshake,
  Mail,
  NotebookPen,
  PhoneCall,
  Presentation,
  Target,
  Trophy,
  TrendingUp,
  UserPlus,
  Video,
  ArrowRightLeft,
  Send,
} from "lucide-react";
import type {
  ActivityItem,
  ForecastSeries,
  Kpi,
  LeadFunnelStage,
  PipelineStage,
  Reminder,
  TeamMember,
} from "@/types";

export const KPIS: Kpi[] = [
  {
    id: "revenue",
    label: "Total Revenue (YTD)",
    value: 2.45,
    prefix: "$",
    suffix: "M",
    decimals: 2,
    delta: 18.6,
    compareLabel: "vs $2.07M last year",
    tone: "teal",
    icon: CircleDollarSign,
    series: [12, 14, 13, 18, 16, 22, 20, 27, 31, 29, 36],
  },
  {
    id: "open-deals",
    label: "Open Deals",
    value: 128,
    delta: 13.5,
    compareLabel: "vs 113 last month",
    tone: "red",
    icon: Handshake,
    series: [10, 12, 11, 15, 14, 17, 16, 21, 22, 26, 28],
  },
  {
    id: "win-rate",
    label: "Win Rate",
    value: 24.7,
    suffix: "%",
    decimals: 1,
    delta: 4.3,
    compareLabel: "vs 20.4% last month",
    tone: "teal",
    icon: Target,
    series: [18, 20, 19, 22, 21, 24, 23, 26, 25, 29, 31],
  },
  {
    id: "avg-deal",
    label: "Avg. Deal Size",
    value: 18.6,
    prefix: "$",
    suffix: "K",
    decimals: 1,
    delta: 8.7,
    compareLabel: "vs $17.1K last month",
    tone: "amber",
    icon: TrendingUp,
    series: [14, 15, 14, 17, 16, 18, 19, 18, 22, 21, 25],
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    key: "prospecting",
    name: "Prospecting",
    tone: "blue",
    total: "$320K",
    dealCount: 18,
    moreDeals: 15,
    deals: [
      { id: "p1", company: "BrightWave Solutions", amount: "$25,000", tone: "blue" },
      { id: "p2", company: "Nexus Technologies", amount: "$18,500", tone: "teal" },
      { id: "p3", company: "Quantum Enterprises", amount: "$15,000", tone: "purple" },
    ],
  },
  {
    key: "qualification",
    name: "Qualification",
    tone: "teal",
    total: "$540K",
    dealCount: 22,
    moreDeals: 19,
    deals: [
      { id: "q1", company: "Vector Marketing", amount: "$27,500", tone: "red" },
      { id: "q2", company: "Summit Partners", amount: "$22,000", tone: "teal" },
      { id: "q3", company: "BluePeak Industries", amount: "$19,000", tone: "pink" },
    ],
  },
  {
    key: "proposal",
    name: "Proposal",
    tone: "amber",
    total: "$780K",
    dealCount: 16,
    moreDeals: 13,
    deals: [
      { id: "pr1", company: "Apex Corp", amount: "$38,000", tone: "amber" },
      { id: "pr2", company: "Stride Inc.", amount: "$28,000", tone: "blue" },
      { id: "pr3", company: "Elevate Systems", amount: "$24,500", tone: "green" },
    ],
  },
  {
    key: "negotiation",
    name: "Negotiation",
    tone: "red",
    total: "$610K",
    dealCount: 8,
    moreDeals: 5,
    deals: [
      { id: "n1", company: "GlobalTech Solutions", amount: "$45,000", tone: "purple" },
      { id: "n2", company: "InnovateX", amount: "$32,000", tone: "red" },
    ],
  },
  {
    key: "closed-won",
    name: "Closed Won",
    tone: "green",
    total: "$1.25M",
    dealCount: 11,
    moreDeals: 8,
    deals: [
      { id: "c1", company: "TechVision Corp", amount: "$55,000", tone: "teal" },
      { id: "c2", company: "Dynamic SaaS", amount: "$48,500", tone: "blue" },
    ],
  },
];

export const REMINDERS: Reminder[] = [
  {
    id: "r1",
    title: "Follow up with Apex Corp",
    subtitle: "Proposal discussion",
    date: "May 12",
    time: "Overdue",
    icon: Mail,
    tone: "blue",
    overdue: true,
  },
  {
    id: "r2",
    title: "Call with Sarah Johnson",
    subtitle: "Budget approval",
    date: "May 13",
    time: "10:00 AM",
    icon: PhoneCall,
    tone: "green",
  },
  {
    id: "r3",
    title: "Demo with Vector Marketing",
    subtitle: "Product walkthrough",
    date: "May 13",
    time: "02:00 PM",
    icon: Video,
    tone: "red",
  },
  {
    id: "r4",
    title: "Follow up with InnovateX",
    subtitle: "Contract negotiation",
    date: "May 14",
    time: "11:00 AM",
    icon: Presentation,
    tone: "teal",
  },
  {
    id: "r5",
    title: "Email BluePeak Industries",
    subtitle: "Pricing details",
    date: "May 15",
    time: "09:30 AM",
    icon: Mail,
    tone: "teal",
  },
];

export const SALES_TARGET = {
  percent: 72,
  target: 3.4,
  achieved: 2.45,
  remaining: 0.95,
  period: "Fiscal Year 2025",
};

export const TEAM: TeamMember[] = [
  { id: "t1", name: "Alex Morgan", amount: 620000, attainment: 92 },
  { id: "t2", name: "Jamie Lee", amount: 510000, attainment: 81 },
  { id: "t3", name: "Taylor Smith", amount: 430000, attainment: 68 },
  { id: "t4", name: "Jordan Patel", amount: 380000, attainment: 63 },
  { id: "t5", name: "Casey Brown", amount: 310000, attainment: 46 },
];

export const FORECAST_SUMMARY = {
  total: 3.72,
  delta: 14.3,
};

export const FORECAST: ForecastSeries = {
  labels: ["May", "Jun", "Jul", "Aug", "Sep", "Oct"],
  closedWon: [0.55, 0.95, 1.2, 1.8, 2.6, 3.72],
  forecast: [0.55, 0.9, 1.35, 1.7, 2.3, 3.3],
};

export const RECENT_ACTIVITY: ActivityItem[] = [
  {
    id: "a1",
    type: "deal",
    title: "Won Deal",
    description: "TechVision Corp deal won\n$55,000",
    time: "10:30 AM",
    icon: Trophy,
    tone: "green",
  },
  {
    id: "a2",
    type: "deal",
    title: "New Deal Created",
    description: "Apex Corp deal created\n$35,000",
    time: "Yesterday",
    icon: UserPlus,
    tone: "blue",
  },
  {
    id: "a3",
    type: "stage",
    title: "Stage Updated",
    description: "Stride Inc. moved to Proposal\n$28,000",
    time: "Yesterday",
    icon: ArrowRightLeft,
    tone: "amber",
  },
  {
    id: "a4",
    type: "note",
    title: "Note Added",
    description: "Note added to GlobalTech Solutions",
    time: "May 10",
    icon: NotebookPen,
    tone: "purple",
  },
  {
    id: "a5",
    type: "email",
    title: "Email Sent",
    description: "Proposal email sent to\nBluePeak Industries",
    time: "May 9",
    icon: Send,
    tone: "teal",
  },
];

export const LEAD_FUNNEL: LeadFunnelStage[] = [
  { id: "new", label: "New", count: 156, delta: 12.4, percent: 39, tone: "teal" },
  { id: "contacted", label: "Contacted", count: 98, delta: 9.8, percent: 25, tone: "blue" },
  { id: "qualified", label: "Qualified", count: 64, delta: 15.2, percent: 16, tone: "amber" },
  { id: "converted", label: "Converted", count: 32, delta: 20.0, percent: 8, tone: "purple" },
  { id: "lost", label: "Lost", count: 48, delta: 3.1, percent: 12, tone: "red" },
];

export const LEAD_TILE_LABELS: Record<string, string> = {
  new: "New Leads",
  contacted: "Contacted",
  qualified: "Qualified",
  converted: "Converted",
};
