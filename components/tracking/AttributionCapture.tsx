"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution-capture";

/**
 * Guarda la entrada de la sesión (UTM, click IDs, referrer externo) apenas
 * carga cualquier página. Montado una vez en el root layout. No renderiza nada
 * y no toca dataLayer, gtag, Pixel ni CAPI.
 */
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
