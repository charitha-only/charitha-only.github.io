import { ADSENSE_CLIENT_ID, isAdSenseConfigured } from "@/lib/site";

interface AdSlotProps {
  slotId: string;
  label?: string;
}

/**
 * Architectural boundary for future Google AdSense units.
 *
 * Compliance guarantees:
 * 1. Renders nothing until NEXT_PUBLIC_ADSENSE_ENABLED="true" and a valid
 *    ca-pub-* client ID are explicitly configured.
 * 2. Never injects fake ads, dummy banners, or misleading interactive UI.
 * 3. Includes generous vertical spacing when active to prevent accidental clicks.
 */
export function AdSlot({ slotId, label = "Advertisement" }: AdSlotProps) {
  if (!isAdSenseConfigured()) {
    return null;
  }

  return (
    <aside
      aria-label={label}
      className="my-10 border-y border-slate-200 py-6 text-center dark:border-slate-800"
    >
      <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-slate-400">
        {label}
      </p>
      <ins
        className="adsbygoogle block"
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
