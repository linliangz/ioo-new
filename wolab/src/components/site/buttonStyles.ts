const buttonBase =
  "min-h-11 items-center justify-center rounded-[4px] px-5 py-3 text-[15px] font-medium transition-colors";

export const primaryClass = `inline-flex ${buttonBase} bg-navy text-white hover:bg-navy-ink`;

export const secondaryClass = `inline-flex ${buttonBase} border border-navy bg-white text-navy hover:bg-wash`;

/** Visual styles only, so a header link can stay hidden below the desktop breakpoint. */
export const secondaryLook = `${buttonBase} border border-navy bg-white text-navy hover:bg-wash`;

export const bandClass = `inline-flex ${buttonBase} bg-white text-navy hover:bg-on-navy`;
