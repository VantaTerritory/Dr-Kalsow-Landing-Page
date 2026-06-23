"use client";

import { siteConfig } from "@/lib/site-config";
import { trackClickToCall } from "@/lib/tracking";

/** tel: link that fires the consent-gated click-to-call event. */
export function CallLink({
  className,
  children,
  "aria-label": ariaLabel,
}: {
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
}) {
  return (
    <a
      href={`tel:${siteConfig.phone.tel}`}
      className={className}
      aria-label={ariaLabel}
      onClick={() => trackClickToCall()}
    >
      {children}
    </a>
  );
}
