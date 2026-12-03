"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

export default function LiveTierCtas({ bookingUrl }: { bookingUrl: string }) {
  return (
    <div className="flex flex-wrap gap-3 mt-6">
      <Link
        href="/founder-focus/apply"
        data-cursor-hover
        className="sn-btn sn-btn-solid"
        onClick={() => trackEvent("founder_focus_paid_click", { target: "apply" })}
      >
        Apply for Live
      </Link>
      {bookingUrl ? (
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-hover
          className="sn-btn sn-btn-outline"
          onClick={() => trackEvent("founder_focus_paid_click", { target: "booking" })}
        >
          Book the interview
        </a>
      ) : (
        <span className="sn-btn sn-btn-outline opacity-60 cursor-not-allowed" aria-disabled="true">
          Booking: coming in the live build
        </span>
      )}
    </div>
  );
}
