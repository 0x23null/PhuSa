const clamp = (min: number, value: number, max: number) => Math.max(min, Math.min(value, max));

/** The web welcome container's cqw / cqh values are relative to its usable frame. */
export function onboardingLayout(width: number, height: number, insetTop: number, insetBottom: number) {
  const available = Math.max(1, height - insetTop - insetBottom);
  const compact = available < 590;
  return {
    available,
    compact,
    titleSize: compact ? 25 : clamp(26, Math.min(width * .093, available * .05), 39),
    descriptionSize: clamp(14, width * .04, 16),
    descGap: clamp(10, available * .02, 18),
    artSize: compact
      ? Math.min(width * .8, available * .4)
      : clamp(160, Math.min(width * .94, available * .48), 380),
    CTAHeight: clamp(48, available * .075, 60),
    footerGap: compact ? 0 : clamp(6, available * .02, 18),
  };
}
