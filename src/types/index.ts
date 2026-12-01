import type { LucideIcon } from "lucide-react";

export type Tone = "teal" | "red" | "amber" | "blue" | "green" | "purple" | "pink";

/* ---------- Navigation ---------- */
export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
}

/* ---------- Dashboard ---------- */
export interface Kpi {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta: number;
  compareLabel: string;
  tone: Tone;
  icon: LucideIcon;
  series: number[];
}

export type StageKey = "prospecting" | "qualification" | "proposal" | "negotiation" | "closed-won";

export interface StageMeta {
  key: StageKey;
  name: string;
  tone: Tone;
}

export interface PipelineDealPreview {
  id: string;
  company: string;
  amount: string;
  tone: Tone;
}

export interface PipelineStage extends StageMeta {
  total: string;
  dealCount: number;
  deals: PipelineDealPreview[];
  moreDeals: number;
}

export interface Reminder {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  icon: LucideIcon;
  tone: Tone;
  overdue?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  amount: number;
  attainment: number;
}

export interface ActivityItem {
  id: string;
  type: "deal" | "call" | "email" | "meeting" | "note" | "stage";
  title: string;
  description: string;
  time: string;
  day?: string;
  icon: LucideIcon;
  tone: Tone;
}

export interface LeadFunnelStage {
  id: string;
  label: string;
  count: number;
  delta: number;
  percent: number;
  tone: Tone;
}

export interface ForecastSeries {
  labels: string[];
  closedWon: number[];
  forecast: number[];
}

/* ---------- CRM entities ---------- */
export interface Deal {
  id: string;
  company: string;
  title: string;
  amount: number;
  stage: StageKey;
  owner: string;
  closeDate: string;
  probability: number;
}

export type LeadStatus = "New" | "Contacted" | "Qualified" | "Converted" | "Lost";

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  source: string;
  status: LeadStatus;
  score: number;
  value: number;
  owner: string;
  created: string;
}

export interface Contact {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  tags: string[];
}

export interface Account {
  id: string;
  name: string;
  industry: string;
  revenue: number;
  employees: number;
  health: number;
  openDeals: number;
  owner: string;
  tone: Tone;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  sold: number;
  growth: number;
  description: string;
  tone: Tone;
  icon: LucideIcon;
  series: number[];
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  category: string;
  connected: boolean;
  icon: LucideIcon;
  tone: Tone;
}

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  time: string;
  title: string;
  subtitle: string;
  tone: Tone;
}
