import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { sendFounderFocusApplicationEmail } from "@/lib/email";
import { founderFocusApplicationSchema } from "@/lib/founderFocus/schema";

// Mirrors src/app/api/contact/route.ts: write to Supabase AND email the
// team via Resend, independently -- the submission only fails if both
// channels fail. Brief section 6b: "Store submissions the way the
// existing forms store theirs and notify the existing contact email."
export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = founderFocusApplicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields.",
        fieldErrors: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot only; this form carries no "render time" field to also check,
  // unlike the Happy Hour interest form, since applications are reviewed
  // by a human either way and a slower bot check isn't worth the added
  // friction for a real founder filling this in carefully.
  if (data.companyWebsiteConfirm.trim().length > 0) {
    return NextResponse.json({ success: true }, { status: 201 });
  }

  let savedToDatabase = false;
  try {
    const supabase = getSupabaseServerClient();
    const { error } = await supabase.from("founder_focus_applications").insert({
      name: data.name,
      email: data.email,
      company: data.company,
      role: data.role,
      website: data.website || null,
      linkedin: data.linkedin || null,
      country: data.country,
      one_liner: data.oneLiner,
      tier: data.tier,
      publish_consent: data.publishConsent,
      email_consent: data.emailConsent,
    });
    if (error) {
      console.error("Supabase insert error (founder_focus_applications):", error.message);
    } else {
      savedToDatabase = true;
    }
  } catch (err) {
    console.error("Founder Focus application (Supabase) error:", err);
  }

  const emailSent = await sendFounderFocusApplicationEmail({
    name: data.name,
    email: data.email,
    company: data.company,
    role: data.role,
    website: data.website,
    linkedin: data.linkedin,
    oneLiner: data.oneLiner,
    tier: data.tier,
    country: data.country,
  });

  if (!savedToDatabase && !emailSent) {
    return NextResponse.json(
      { error: "Could not save your application. Please try again, or email us directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
