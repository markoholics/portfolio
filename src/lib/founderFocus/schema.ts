import { z } from "zod";

// Brief section 6b: the application form's publication consent is
// required; the second (email) consent is optional and separate, per the
// brief's own compliance rules -- never bundled into one checkbox.
export const founderFocusApplicationSchema = z.object({
  name: z.string().trim().min(1, "Name is required."),
  company: z.string().trim().min(1, "Company is required."),
  role: z.string().trim().min(1, "Role is required."),
  website: z.string().trim().optional().or(z.literal("")),
  linkedin: z.string().trim().optional().or(z.literal("")),
  country: z.string().trim().min(1, "Country is required."),
  email: z.string().trim().email("Enter a valid email address."),
  oneLiner: z
    .string()
    .trim()
    .min(1, "Tell us what you build, in one line.")
    .max(400, "Keep it to one line, under 400 characters."),
  tier: z.enum(["free", "live"], { message: "Choose a tier." }),
  publishConsent: z.literal(true, {
    message: "Permission to publish the interview is required.",
  }),
  emailConsent: z.boolean().optional().default(false),
  // Honeypot: real visitors never see or fill this.
  companyWebsiteConfirm: z.string().max(0).optional().default(""),
});

export type FounderFocusApplicationValues = z.infer<typeof founderFocusApplicationSchema>;
