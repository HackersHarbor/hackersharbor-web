
import type { AdSettings, AdSlotKey } from "./journal.types";
import styles from "../journal-experience.module.css";

interface AdSpaceProps {
  slot: AdSlotKey;
  settings: AdSettings;
  className?: string;
}

/**
 * Renders an intentionally blank reserved advertising placement.
 *
 * No advertisements, sponsor labels, tracking scripts, or creatives
 * are rendered by this component.
 */
export default function AdSpace({
  slot,
  settings,
  className,
}: AdSpaceProps) {
  if (settings.mode === "adfree" || !settings.slots[slot]) {
    return null;
  }

  const classes = [styles.adSpace, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      aria-hidden="true"
      data-ad-slot={slot}
    />
  );
}
