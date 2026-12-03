import { IS_PREVIEW } from "@/lib/preview";

export default function PreviewBanner() {
  if (!IS_PREVIEW) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[200] py-2 text-center text-[0.65rem] uppercase tracking-[0.2em] font-medium"
      style={{ background: "var(--sn-accent)", color: "var(--sn-on-accent)" }}
    >
      Preview build, not live
    </div>
  );
}
