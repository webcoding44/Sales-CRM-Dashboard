import {
  BarChart3,
  Bot,
  CalendarCheck,
  Cloud,
  CreditCard,
  Database,
  Headphones,
  Mail,
  MessageSquare,
  ShieldCheck,
  Video,
  Workflow,
  Zap,
  Cpu,
} from "lucide-react";
import type {
  Account,
  CalendarEvent,
  Contact,
  Deal,
  Integration,
  Lead,
  LeadStatus,
  Product,
  StageMeta,
  Tone,
} from "@/types";

/* ---------------- Deals ---------------- */
export const STAGE_META: StageMeta[] = [
  { key: "prospecting", name: "Prospecting", tone: "blue" },
  { key: "qualification", name: "Qualification", tone: "teal" },
  { key: "proposal", name: "Proposal", tone: "amber" },
  { key: "negotiation", name: "Negotiation", tone: "red" },
  { key: "closed-won", name: "Closed Won", tone: "green" },
];

export const DEALS: Deal[] = [
  { id: "d1", company: "BrightWave Solutions", title: "Platform license", amount: 25000, stage: "prospecting", owner: "Alex Morgan", closeDate: "Jun 20", probability: 15 },
  { id: "d2", company: "Nexus Technologies", title: "Annual subscription", amount: 18500, stage: "prospecting", owner: "Jamie Lee", closeDate: "Jun 28", probability: 20 },
  { id: "d3", company: "Quantum Enterprises", title: "Analytics add-on", amount: 15000, stage: "prospecting", owner: "Casey Brown", closeDate: "Jul 02", probability: 10 },
  { id: "d4", company: "Vector Marketing", title: "Team expansion", amount: 27500, stage: "qualification", owner: "Taylor Smith", closeDate: "Jun 14", probability: 35 },
  { id: "d5", company: "Summit Partners", title: "Enterprise pilot", amount: 22000, stage: "qualification", owner: "Alex Morgan", closeDate: "Jun 18", probability: 40 },
  { id: "d6", company: "BluePeak Industries", title: "Onboarding package", amount: 19000, stage: "qualification", owner: "Jordan Patel", closeDate: "Jun 22", probability: 30 },
  { id: "d7", company: "Apex Corp", title: "Premium plan", amount: 38000, stage: "proposal", owner: "Alex Morgan", closeDate: "May 30", probability: 55 },
  { id: "d8", company: "Stride Inc.", title: "CRM migration", amount: 28000, stage: "proposal", owner: "Jamie Lee", closeDate: "Jun 05", probability: 60 },
  { id: "d9", company: "Elevate Systems", title: "Support bundle", amount: 24500, stage: "proposal", owner: "Casey Brown", closeDate: "Jun 09", probability: 50 },
  { id: "d10", company: "GlobalTech Solutions", title: "Global rollout", amount: 45000, stage: "negotiation", owner: "Alex Morgan", closeDate: "May 24", probability: 75 },
  { id: "d11", company: "InnovateX", title: "Contract renewal", amount: 32000, stage: "negotiation", owner: "Taylor Smith", closeDate: "May 27", probability: 80 },
  { id: "d12", company: "Orbit Labs", title: "API access", amount: 21000, stage: "negotiation", owner: "Jordan Patel", closeDate: "Jun 01", probability: 70 },
  { id: "d13", company: "TechVision Corp", title: "Enterprise suite", amount: 55000, stage: "closed-won", owner: "Alex Morgan", closeDate: "May 12", probability: 100 },
  { id: "d14", company: "Dynamic SaaS", title: "Multi-year deal", amount: 48500, stage: "closed-won", owner: "Jamie Lee", closeDate: "May 08", probability: 100 },
  { id: "d15", company: "Horizon Retail", title: "Starter plan", amount: 12000, stage: "closed-won", owner: "Casey Brown", closeDate: "May 03", probability: 100 },
];

/* ---------------- Leads ---------------- */
export const LEAD_STATUSES: LeadStatus[] = ["New", "Contacted", "Qualified", "Converted", "Lost"];

export const LEAD_STATUS_TONE: Record<LeadStatus, Tone> = {
  New: "teal",
  Contacted: "blue",
  Qualified: "amber",
  Converted: "purple",
  Lost: "red",
};

export const LEADS: Lead[] = [
  { id: "l1", name: "Olivia Bennett", email: "olivia@brightwave.io", company: "BrightWave Solutions", source: "Website", status: "New", score: 82, value: 25000, owner: "Alex Morgan", created: "May 17" },
  { id: "l2", name: "Marcus Chen", email: "marcus@nexustech.com", company: "Nexus Technologies", source: "Referral", status: "Contacted", score: 71, value: 18500, owner: "Jamie Lee", created: "May 16" },
  { id: "l3", name: "Priya Sharma", email: "priya@quantum.co", company: "Quantum Enterprises", source: "LinkedIn", status: "Qualified", score: 88, value: 15000, owner: "Casey Brown", created: "May 15" },
  { id: "l4", name: "Daniel Wright", email: "daniel@vectormkt.com", company: "Vector Marketing", source: "Webinar", status: "Qualified", score: 76, value: 27500, owner: "Taylor Smith", created: "May 14" },
  { id: "l5", name: "Sofia Alvarez", email: "sofia@summitpartners.com", company: "Summit Partners", source: "Event", status: "Converted", score: 94, value: 22000, owner: "Alex Morgan", created: "May 13" },
  { id: "l6", name: "Liam O'Connor", email: "liam@bluepeak.io", company: "BluePeak Industries", source: "Website", status: "New", score: 58, value: 19000, owner: "Jordan Patel", created: "May 12" },
  { id: "l7", name: "Hannah Kim", email: "hannah@elevate.systems", company: "Elevate Systems", source: "Cold Outreach", status: "Contacted", score: 64, value: 24500, owner: "Casey Brown", created: "May 11" },
  { id: "l8", name: "Ethan Brooks", email: "ethan@stride.com", company: "Stride Inc.", source: "Referral", status: "Converted", score: 91, value: 28000, owner: "Jamie Lee", created: "May 10" },
  { id: "l9", name: "Amara Okafor", email: "amara@orbitlabs.dev", company: "Orbit Labs", source: "LinkedIn", status: "Lost", score: 32, value: 21000, owner: "Jordan Patel", created: "May 09" },
  { id: "l10", name: "Noah Fischer", email: "noah@horizonretail.com", company: "Horizon Retail", source: "Website", status: "New", score: 67, value: 12000, owner: "Alex Morgan", created: "May 08" },
];

/* ---------------- Contacts ---------------- */
export const CONTACTS: Contact[] = [
  { id: "c1", name: "Sarah Johnson", title: "VP of Operations", company: "Apex Corp", email: "sarah@apexcorp.com", phone: "+1 (415) 555-0132", location: "San Francisco, CA", tags: ["Decision maker", "Hot"] },
  { id: "c2", name: "Michael Torres", title: "Head of Marketing", company: "Vector Marketing", email: "michael@vectormkt.com", phone: "+1 (212) 555-0198", location: "New York, NY", tags: ["Champion"] },
  { id: "c3", name: "Emily Zhang", title: "CTO", company: "InnovateX", email: "emily@innovatex.io", phone: "+1 (206) 555-0171", location: "Seattle, WA", tags: ["Technical", "Decision maker"] },
  { id: "c4", name: "David Miller", title: "Procurement Lead", company: "BluePeak Industries", email: "david@bluepeak.io", phone: "+1 (312) 555-0144", location: "Chicago, IL", tags: ["Procurement"] },
  { id: "c5", name: "Rachel Green", title: "Director of Sales", company: "GlobalTech Solutions", email: "rachel@globaltech.com", phone: "+1 (617) 555-0123", location: "Boston, MA", tags: ["Hot", "Champion"] },
  { id: "c6", name: "Omar Haddad", title: "Founder & CEO", company: "Dynamic SaaS", email: "omar@dynamicsaas.com", phone: "+1 (512) 555-0189", location: "Austin, TX", tags: ["Decision maker"] },
  { id: "c7", name: "Lena Petrova", title: "Product Manager", company: "TechVision Corp", email: "lena@techvision.com", phone: "+1 (303) 555-0166", location: "Denver, CO", tags: ["Customer"] },
  { id: "c8", name: "James Carter", title: "Finance Director", company: "Stride Inc.", email: "james@stride.com", phone: "+1 (305) 555-0105", location: "Miami, FL", tags: ["Budget owner"] },
  { id: "c9", name: "Chloe Martin", title: "Operations Manager", company: "Elevate Systems", email: "chloe@elevate.systems", phone: "+1 (404) 555-0152", location: "Atlanta, GA", tags: ["Influencer"] },
];

/* ---------------- Accounts ---------------- */
export const ACCOUNTS: Account[] = [
  { id: "a1", name: "TechVision Corp", industry: "Software", revenue: 4200000, employees: 850, health: 94, openDeals: 2, owner: "Alex Morgan", tone: "teal" },
  { id: "a2", name: "GlobalTech Solutions", industry: "IT Services", revenue: 12800000, employees: 2400, health: 82, openDeals: 3, owner: "Alex Morgan", tone: "purple" },
  { id: "a3", name: "Apex Corp", industry: "Manufacturing", revenue: 8600000, employees: 1200, health: 71, openDeals: 2, owner: "Jamie Lee", tone: "amber" },
  { id: "a4", name: "InnovateX", industry: "Biotech", revenue: 3100000, employees: 320, health: 88, openDeals: 1, owner: "Taylor Smith", tone: "red" },
  { id: "a5", name: "Dynamic SaaS", industry: "Software", revenue: 5400000, employees: 410, health: 96, openDeals: 1, owner: "Jamie Lee", tone: "blue" },
  { id: "a6", name: "BluePeak Industries", industry: "Logistics", revenue: 7200000, employees: 980, health: 58, openDeals: 2, owner: "Jordan Patel", tone: "pink" },
  { id: "a7", name: "Stride Inc.", industry: "Retail", revenue: 2900000, employees: 260, health: 76, openDeals: 1, owner: "Jamie Lee", tone: "blue" },
  { id: "a8", name: "Elevate Systems", industry: "Telecom", revenue: 6100000, employees: 740, health: 64, openDeals: 1, owner: "Casey Brown", tone: "green" },
];

/* ---------------- Products ---------------- */
const rising = [10, 12, 11, 15, 14, 18, 17, 22, 25];
const steady = [14, 13, 15, 14, 16, 15, 17, 16, 18];

export const PRODUCT_CATEGORIES = ["All", "Platform", "Add-on", "Services"];

export const PRODUCTS: Product[] = [
  { id: "pr1", name: "SalesFlow Pro", category: "Platform", price: 49, unit: "/user/mo", sold: 1840, growth: 18.2, description: "Full CRM suite with pipelines, automation and reporting.", tone: "teal", icon: Workflow, series: rising },
  { id: "pr2", name: "SalesFlow Enterprise", category: "Platform", price: 129, unit: "/user/mo", sold: 620, growth: 24.5, description: "Advanced security, SSO and unlimited custom objects.", tone: "purple", icon: ShieldCheck, series: rising },
  { id: "pr3", name: "Analytics Suite", category: "Add-on", price: 29, unit: "/user/mo", sold: 960, growth: 12.1, description: "Predictive dashboards, cohort analysis and forecasting.", tone: "blue", icon: BarChart3, series: steady },
  { id: "pr4", name: "AI Assistant", category: "Add-on", price: 19, unit: "/user/mo", sold: 1320, growth: 41.8, description: "Auto-generated emails, call summaries and next best actions.", tone: "pink", icon: Bot, series: rising },
  { id: "pr5", name: "Cloud Storage", category: "Add-on", price: 9, unit: "/user/mo", sold: 2100, growth: 4.2, description: "Secure document storage attached to every deal.", tone: "amber", icon: Cloud, series: steady },
  { id: "pr6", name: "Premium Support", category: "Services", price: 499, unit: "/mo", sold: 210, growth: 9.4, description: "24/7 priority support with a dedicated success manager.", tone: "green", icon: Headphones, series: steady },
  { id: "pr7", name: "Onboarding Package", category: "Services", price: 2500, unit: "one-time", sold: 144, growth: 15.7, description: "Hands-on implementation and data migration for your team.", tone: "red", icon: Cpu, series: rising },
];

/* ---------------- Integrations ---------------- */
export const INTEGRATION_CATEGORIES = ["All", "Communication", "Productivity", "Payments", "Data"];

export const INTEGRATIONS: Integration[] = [
  { id: "i1", name: "Gmail", description: "Sync emails and track opens directly on deals.", category: "Communication", connected: true, icon: Mail, tone: "red" },
  { id: "i2", name: "Slack", description: "Get deal alerts and updates in your team channels.", category: "Communication", connected: true, icon: MessageSquare, tone: "purple" },
  { id: "i3", name: "Zoom", description: "Schedule and log video meetings automatically.", category: "Communication", connected: false, icon: Video, tone: "blue" },
  { id: "i4", name: "Google Calendar", description: "Two-way sync for meetings and reminders.", category: "Productivity", connected: true, icon: CalendarCheck, tone: "teal" },
  { id: "i5", name: "Zapier", description: "Automate workflows with 5,000+ connected apps.", category: "Productivity", connected: false, icon: Zap, tone: "amber" },
  { id: "i6", name: "Stripe", description: "Create invoices and track payments from closed deals.", category: "Payments", connected: false, icon: CreditCard, tone: "purple" },
  { id: "i7", name: "Snowflake", description: "Stream CRM data to your warehouse for deep analysis.", category: "Data", connected: false, icon: Database, tone: "blue" },
  { id: "i8", name: "Google Drive", description: "Attach proposals and contracts from your drive.", category: "Productivity", connected: true, icon: Cloud, tone: "green" },
];

/* ---------------- Calendar ---------------- */
export const CALENDAR_EVENTS: CalendarEvent[] = [
  { id: "e1", date: "2025-05-12", time: "09:00 AM", title: "Follow up with Apex Corp", subtitle: "Proposal discussion", tone: "red" },
  { id: "e2", date: "2025-05-13", time: "10:00 AM", title: "Call with Sarah Johnson", subtitle: "Budget approval", tone: "green" },
  { id: "e3", date: "2025-05-13", time: "02:00 PM", title: "Demo with Vector Marketing", subtitle: "Product walkthrough", tone: "blue" },
  { id: "e4", date: "2025-05-14", time: "11:00 AM", title: "InnovateX negotiation", subtitle: "Contract terms", tone: "amber" },
  { id: "e5", date: "2025-05-15", time: "09:30 AM", title: "Email BluePeak Industries", subtitle: "Pricing details", tone: "teal" },
  { id: "e6", date: "2025-05-16", time: "01:00 PM", title: "Team pipeline review", subtitle: "Weekly sync", tone: "purple" },
  { id: "e7", date: "2025-05-20", time: "10:30 AM", title: "GlobalTech kickoff", subtitle: "Onboarding call", tone: "green" },
  { id: "e8", date: "2025-05-22", time: "03:00 PM", title: "Quarterly business review", subtitle: "Summit Partners", tone: "blue" },
  { id: "e9", date: "2025-05-27", time: "11:00 AM", title: "Contract signing", subtitle: "InnovateX", tone: "amber" },
  { id: "e10", date: "2025-05-30", time: "04:00 PM", title: "Month-end forecast", subtitle: "Leadership meeting", tone: "purple" },
];
