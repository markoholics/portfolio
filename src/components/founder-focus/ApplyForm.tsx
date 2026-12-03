"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { founderFocusApplicationSchema } from "@/lib/founderFocus/schema";
import { trackEvent } from "@/lib/analytics";

const inputClass =
  "w-full rounded-[var(--sn-radius-sm)] px-4 py-3 text-base outline-none transition-colors min-h-[44px]";
const inputStyle = { background: "var(--sn-raised)", border: "1px solid var(--sn-line-strong)", color: "var(--sn-text)" };
const labelClass = "sn-mono block mb-2";
const labelStyle = { color: "var(--sn-muted)" };

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-sm mt-1.5" style={{ color: "var(--sn-signal)" }}>
      {message}
    </p>
  );
}

export default function ApplyForm() {
  const headingId = useId();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [startedTracked, setStartedTracked] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(founderFocusApplicationSchema),
    defaultValues: {
      tier: "free" as const,
      publishConsent: false as unknown as true,
      emailConsent: false,
      companyWebsiteConfirm: "",
    },
  });

  const onFocusStart = () => {
    if (!startedTracked) {
      trackEvent("founder_focus_apply_start");
      setStartedTracked(true);
    }
  };

  const onSubmit = async (values: { tier: "free" | "live"; [key: string]: unknown }) => {
    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/founder-focus/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setErrorMessage(body.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      trackEvent("founder_focus_apply_submit", { tier: values.tier });
      setStatus("success");
    } catch {
      setErrorMessage("Something went wrong. Please try again, or email us directly.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="sn-card p-8" role="status">
        <h2 className="sn-h font-semibold text-2xl" style={{ color: "var(--sn-text)" }}>
          Application received.
        </h2>
        <p className="mt-3" style={{ color: "var(--sn-body)" }}>
          Thanks for applying to Founder Focus. We review applications on a
          rolling, editorial basis. We will follow up by email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-labelledby={headingId} onFocus={onFocusStart} className="sn-card p-7 md:p-9">
      <h2 id={headingId} className="sn-h font-semibold text-2xl mb-6" style={{ color: "var(--sn-text)" }}>
        Apply for Founder Focus
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelClass} style={labelStyle} htmlFor="ff-name">Name</label>
          <input id="ff-name" className={inputClass} style={inputStyle} {...register("name")} />
          <ErrorText id="ff-name-err" message={errors.name?.message} />
        </div>
        <div>
          <label className={labelClass} style={labelStyle} htmlFor="ff-email">Email</label>
          <input id="ff-email" type="email" className={inputClass} style={inputStyle} {...register("email")} />
          <ErrorText id="ff-email-err" message={errors.email?.message} />
        </div>
        <div>
          <label className={labelClass} style={labelStyle} htmlFor="ff-company">Company</label>
          <input id="ff-company" className={inputClass} style={inputStyle} {...register("company")} />
          <ErrorText id="ff-company-err" message={errors.company?.message} />
        </div>
        <div>
          <label className={labelClass} style={labelStyle} htmlFor="ff-role">Role</label>
          <input id="ff-role" className={inputClass} style={inputStyle} {...register("role")} />
          <ErrorText id="ff-role-err" message={errors.role?.message} />
        </div>
        <div>
          <label className={labelClass} style={labelStyle} htmlFor="ff-website">Website</label>
          <input id="ff-website" className={inputClass} style={inputStyle} {...register("website")} />
        </div>
        <div>
          <label className={labelClass} style={labelStyle} htmlFor="ff-linkedin">LinkedIn</label>
          <input id="ff-linkedin" className={inputClass} style={inputStyle} {...register("linkedin")} />
        </div>
        <div>
          <label className={labelClass} style={labelStyle} htmlFor="ff-country">Country</label>
          <input id="ff-country" className={inputClass} style={inputStyle} {...register("country")} />
          <ErrorText id="ff-country-err" message={errors.country?.message} />
        </div>
        <div>
          <label className={labelClass} style={labelStyle} htmlFor="ff-tier">Tier you are interested in</label>
          <select id="ff-tier" className={inputClass} style={inputStyle} {...register("tier")}>
            <option value="free">Free written interview</option>
            <option value="live">Founder Focus Live (paid)</option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label className={labelClass} style={labelStyle} htmlFor="ff-one-liner">What do you build, in one line</label>
        <textarea id="ff-one-liner" rows={2} className={inputClass} style={inputStyle} {...register("oneLiner")} />
        <ErrorText id="ff-one-liner-err" message={errors.oneLiner?.message} />
      </div>

      {/* Honeypot: hidden from real visitors via CSS, not display:none, so
          most bots that skip hidden fields still fill it in. */}
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <label htmlFor="ff-hp">Leave this field empty</label>
        <input id="ff-hp" type="text" tabIndex={-1} autoComplete="off" {...register("companyWebsiteConfirm")} />
      </div>

      <div className="mt-6 space-y-4">
        <label className="flex items-start gap-3 text-sm" style={{ color: "var(--sn-text-high)" }}>
          <input type="checkbox" className="mt-1 w-5 h-5 shrink-0" {...register("publishConsent")} />
          <span>
            I give permission to publish the written interview on the
            Markoholics website. For the paid tier, this also covers the
            video and its email distribution. I understand I can edit the
            interview before publication and can ask for it to be removed
            afterwards.
          </span>
        </label>
        <ErrorText id="ff-consent-err" message={errors.publishConsent?.message} />

        <label className="flex items-start gap-3 text-sm" style={{ color: "var(--sn-text-high)" }}>
          <input type="checkbox" className="mt-1 w-5 h-5 shrink-0" {...register("emailConsent")} />
          <span>
            Optional: I would also like to receive emails from Markoholics.
            This is separate from the interview itself.
          </span>
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm" style={{ color: "var(--sn-signal)" }}>{errorMessage}</p>
      )}

      <button type="submit" disabled={status === "submitting"} className="sn-btn sn-btn-solid mt-7">
        {status === "submitting" ? "Submitting..." : "Submit application"}
      </button>
    </form>
  );
}
