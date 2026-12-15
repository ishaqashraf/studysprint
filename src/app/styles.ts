// Tailwind classes shared by several pages, so they all look the same.

export const PAGE =
  "mx-auto flex w-full max-w-xl flex-col gap-8 px-4 pt-6 pb-16 sm:pt-12";

const BUTTON =
  "inline-flex min-h-12 items-center justify-center rounded-lg px-5 font-semibold disabled:opacity-60";

export const PRIMARY_BUTTON = `${BUTTON} bg-accent text-white hover:bg-accent-dark`;

export const SECONDARY_BUTTON = `${BUTTON} border-2 border-accent bg-surface text-accent hover:bg-paper`;

export const INPUT =
  "min-h-12 w-full min-w-0 rounded-lg border border-line-strong bg-surface px-3";

export const BACK_LINK =
  "inline-flex min-h-11 items-center self-start font-medium text-accent underline underline-offset-4 wrap-anywhere";

export const PAGE_TITLE =
  "text-3xl font-bold tracking-tight text-balance wrap-anywhere";
