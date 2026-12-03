// Illustrative data only, per brief section 7: "/dashboard-demo ... All
// data from data/demo-dashboard.ts, with fictional company names and a
// visible 'Illustrative data' label on every view." None of the company
// names, numbers or quotes below are real clients or real results --
// they exist only to show the shape of the real client dashboard.

export interface FunnelStage {
  label: string;
  count: number;
  /** Percent of the first stage, used for the bar's width/height. */
  percentOfTop: number;
}

export const funnelStages: FunnelStage[] = [
  { label: "Contacted", count: 1240, percentOfTop: 100 },
  { label: "Replied", count: 148, percentOfTop: 62 },
  { label: "Positive reply", count: 41, percentOfTop: 40 },
  { label: "Meeting booked", count: 22, percentOfTop: 30 },
  { label: "Meeting held", count: 17, percentOfTop: 24 },
  { label: "Qualified", count: 9, percentOfTop: 16 },
  { label: "Proposal", count: 4, percentOfTop: 9 },
  { label: "Closed", count: 2, percentOfTop: 5 },
];

export interface DashboardKpi {
  label: string;
  value: string;
  detail: string;
}

export const dashboardKpis: DashboardKpi[] = [
  { label: "Meetings held", value: "17", detail: "77% show up rate" },
  { label: "Qualified", value: "9", detail: "53% of meetings held" },
  { label: "Open proposals", value: "4", detail: "2 closed this month" },
  { label: "Stalled", value: "1", detail: "Follow-up drafted" },
];

export interface StalledDeal {
  company: string;
  age: string;
  note: string;
}

export const stalledDeals: StalledDeal[] = [
  {
    company: "Hollowbyte",
    age: "7 days",
    note: "Proposal sent. No reply. Follow-up drafted for approval.",
  },
];

export interface ApprovalDraft {
  id: string;
  to: string;
  message: string;
}

export const approvalQueue: ApprovalDraft[] = [
  {
    id: "a",
    to: "VP Sales, Quillbase",
    message:
      "Saw you opened a RevOps role last week. Teams at your stage usually feel the handoff gap first. Worth comparing notes on how others fixed it?",
  },
  {
    id: "b",
    to: "Head of Growth, Hollowbyte",
    message:
      "Your launch thread on Reddit asked for a better way to qualify demo requests. We built one for a similar team. Happy to share the outline.",
  },
  {
    id: "c",
    to: "Founder, Orbital Ledger",
    message:
      "Congratulations on the seed round. Founders at this point usually decide who owns outbound. Open to a short call on how to split it?",
  },
];

export interface CallQualityRow {
  company: string;
  showedUp: "Yes" | "No show";
  buyerIntent: "High" | "Medium" | "Low" | "None";
  note: string;
}

export const callQualityRows: CallQualityRow[] = [
  {
    company: "Quillbase",
    showedUp: "Yes",
    buyerIntent: "High",
    note: "Buyer described the pain in the first two minutes. Founder moved to the pitch only after that.",
  },
  {
    company: "Orbital Ledger",
    showedUp: "Yes",
    buyerIntent: "Medium",
    note: "Budget not confirmed. Next step set for a short follow-up.",
  },
  {
    company: "Hollowbyte",
    showedUp: "Yes",
    buyerIntent: "Low",
    note: "Pitch started before the pain was clear. Flagged for call coaching.",
  },
  {
    company: "Pinewood Cloud",
    showedUp: "No show",
    buyerIntent: "None",
    note: "Reminder sent. Reschedule requested.",
  },
];
