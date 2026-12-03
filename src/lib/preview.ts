// Preview-build gating for the Signal Noir redesign branch.
// Set NEXT_PUBLIC_IS_PREVIEW=true on this branch's Vercel Preview
// environment only. Leave unset (or "false") everywhere else, including
// production, so this always evaluates to false there.
export const IS_PREVIEW = process.env.NEXT_PUBLIC_IS_PREVIEW === "true";
