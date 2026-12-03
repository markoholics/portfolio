// Micro packages + Founder Focus Live pricing (brief sections 6 and 6b).
//
// This file does NOT hold the live Sprint/Engine/Partner service prices --
// those stay exactly where they already are (src/lib/fit-check/config.ts,
// PRICING / PRICING_PLANS), unmoved, per the brief's explicit instruction.
//
// Every price here carries a status:
//   - "hypothesis": a price nobody has tested yet. /micro-packages shows a
//     small "Draft price" marker next to these, but only in preview builds
//     (see src/lib/preview.ts) -- that marker must never ship to production
//     before the price is confirmed and its status is changed.
//   - "confirmed": a real, settled price (currently only Founder Focus
//     Live, per brief section 6b).
//   - "live": reserved for a price that has since gone through the normal
//     checkout/booking flow at least once. Nothing here is "live" yet.
//
// `usd: null` renders as the literal string "[USD TBC]" wherever it's
// shown -- never a guessed number. Same idea for `inr: null`.

export type PriceStatus = "hypothesis" | "confirmed" | "live";

export interface Price {
  /** Amount in INR (whole rupees), or null if not yet set. */
  inr: number | null;
  /** Amount in USD (whole dollars), or null if not yet set. */
  usd: number | null;
  status: PriceStatus;
  /** e.g. "a month", "one time". */
  unit: string;
}

export const PLACEHOLDER_PRICE = "[PRICE]";
export const USD_TBC = "[USD TBC]";
export const INR_TBC = "[INR TBC]";

export function formatPrice(price: Price, currency: "INR" | "USD"): string {
  if (currency === "INR") {
    return price.inr === null ? INR_TBC : `₹${price.inr.toLocaleString("en-IN")}`;
  }
  return price.usd === null ? USD_TBC : `$${price.usd.toLocaleString("en-US")}`;
}

export interface MicroPackage {
  id: "founder-voice" | "done-with-you" | "diy";
  name: string;
  tag: string;
  description: string;
  /** "Where the humans sit" note the brief asks for on /micro-packages. */
  humanNote: string;
  items: string[];
  term: string;
  /** Founder Voice has two price points depending on channel scope. */
  prices: { label: string; price: Price }[];
  ctaLabel: string;
}

export const microPackages: MicroPackage[] = [
  {
    id: "founder-voice",
    name: "Founder Voice",
    tag: "LinkedIn and X ghostwriting",
    description:
      "For founders who know their story and have no time to publish it. One 45 minute voice call a month, twelve posts per channel, and a shared board to approve, edit or kill any draft.",
    humanNote:
      "The founder approves every post. A Markoholics editor checks facts and tone before it reaches you.",
    items: [
      "One 45 minute voice call a month",
      "Twelve posts a month on each channel you choose",
      "A shared approval board for every draft",
      "A monthly note on what landed and why",
    ],
    term: "Three month minimum",
    prices: [
      { label: "LinkedIn only", price: { inr: 15_000, usd: null, status: "hypothesis", unit: "a month" } },
      { label: "LinkedIn plus X", price: { inr: 25_000, usd: null, status: "hypothesis", unit: "a month" } },
    ],
    ctaLabel: "Book a voice call",
  },
  {
    id: "done-with-you",
    name: "Done With You",
    tag: "GTM sprint",
    description:
      "For teams with a budget below full service who can run the work with guidance. You keep the pen, we hand you the map: ICP map, signal research, content frameworks and a fortnightly call.",
    humanNote:
      "A strategist reviews your ICP and every signal list before your team uses it.",
    items: [
      "ICP map and buyer segments",
      "Signal research across LinkedIn, X and Reddit",
      "Content frameworks for your team to run with",
      "A fortnightly working call",
    ],
    term: "Three months. First month credited if you move to a full engagement.",
    prices: [
      { label: "Done With You", price: { inr: 30_000, usd: null, status: "hypothesis", unit: "a month" } },
    ],
    ctaLabel: "Start a sprint",
  },
  {
    id: "diy",
    name: "Do It Yourself",
    tag: "Playbooks and GTM tool",
    description:
      "For operators who want to build in-house. Playbooks and templates now, with a waitlist for the Markoholics GTM tool.",
    humanNote:
      "You are the human in the loop. The playbooks tell you where to put the checkpoints.",
    items: [
      "GTM playbooks and templates",
      "ICP and signal worksheets",
      "Message frameworks and teardown examples",
      "Early access to the Markoholics GTM tool when it opens",
    ],
    term: "Waitlist open. Tool launch date [TBC].",
    prices: [
      { label: "Do It Yourself", price: { inr: null, usd: null, status: "hypothesis", unit: "" } },
    ],
    ctaLabel: "Join the waitlist",
  },
];

// Comparison table rows, exactly the columns the brief asks for (strategy,
// content, execution, dashboard, calls), one cell per micro package above.
export const microPackageComparison: { row: string; cells: string[] }[] = [
  { row: "Strategy and ICP", cells: ["Voice only", "Included", "Worksheets"] },
  { row: "Content", cells: ["12 posts a month, per channel", "Frameworks you run", "Templates"] },
  { row: "Execution", cells: ["You publish, we draft", "You run it", "You run it"] },
  { row: "Dashboard", cells: ["No", "Scorecard", "No"] },
  { row: "Calls", cells: ["Monthly", "Fortnightly", "None"] },
];

// Brief section 6b: "add founderFocusLive to config/pricing.ts with USD
// 50, INR null and status confirmed." Shown only on /founder-focus.
export const founderFocusLive: Price = {
  inr: null,
  usd: 50,
  status: "confirmed",
  unit: "one time",
};
