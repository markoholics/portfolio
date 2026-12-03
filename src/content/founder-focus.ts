// Founder Focus (brief section 6b): a free written interview, with a paid
// "Live" upgrade. No invented interviews, founders, logos or quotes --
// the one sample below is clearly fictional and labelled as such
// everywhere it appears, so the published-interviews grid isn't empty
// before a real founder has gone through the process.

export type FounderFocusTier = "free" | "live";

export interface FounderFocusQA {
  q: string;
  a: string;
}

export interface FounderFocusInterview {
  slug: string;
  tier: FounderFocusTier;
  /** True for the one seeded sample; every real interview omits this. */
  fictional?: boolean;
  founderName: string;
  company: string;
  role: string;
  country: string;
  website?: string;
  linkedin?: string;
  headline: string;
  bio: string;
  questions: FounderFocusQA[];
  /** Live tier only: an unlisted YouTube/Vimeo URL, never a video file. */
  videoUrl?: string;
  publishedDate: string; // ISO yyyy-mm-dd
}

export const FOUNDER_FOCUS_MONTHLY_CAP = "[N per month]";

export const founderFocusInterviews: FounderFocusInterview[] = [
  {
    slug: "sample-fictional-interview",
    tier: "free",
    fictional: true,
    founderName: "Asha Varma (sample, fictional)",
    company: "[Fictional sample company]",
    role: "Founder",
    country: "India",
    headline: "A fictional sample, so this page is not shown empty.",
    bio: "This is a placeholder interview used only to show the page layout. Asha Varma is not a real person and [Fictional sample company] is not a real company.",
    questions: [
      {
        q: "What does [Fictional sample company] build?",
        a: "This is sample answer text standing in for a real founder's words. It is not a real product description.",
      },
      {
        q: "What was the hardest part of finding product-market fit?",
        a: "Sample answer text. A real interview answer will replace this once a founder completes the written process.",
      },
      {
        q: "What should other founders in your category know?",
        a: "Sample answer text, kept intentionally generic so nobody mistakes it for real advice from a real founder.",
      },
    ],
    publishedDate: "2026-01-01",
  },
];

export function getFounderFocusInterview(slug: string) {
  return founderFocusInterviews.find((i) => i.slug === slug);
}
