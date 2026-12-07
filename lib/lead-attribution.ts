// Atribución de sesión para el lead (dic-2026). Helpers puros: los usa el
// navegador al capturar y el servidor al sanear lo que llega en /api/lead.
//
// Dato interno de la clínica: viaja solo al mail del lead. NUNCA a /api/capi,
// Pixel, dataLayer ni gtag (Meta clasifica la cirugía plástica como Health &
// Wellness). Minimización: landingPage conserva solo utm_* / click IDs y
// referrer queda en el origin.

export type LeadAttribution = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  fbclid?: string;
  msclkid?: string;
  /** Página de entrada de la sesión (path + solo utm_* / click IDs). */
  landingPage?: string;
  /** Origin del referrer externo. */
  referrer?: string;
  /** Página desde la que se envió el formulario (pathname, sin query). */
  page?: string;
};

export const ATTRIBUTION_KEYS = [
  "utmSource",
  "utmMedium",
  "utmCampaign",
  "utmTerm",
  "utmContent",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
  "landingPage",
  "referrer",
  "page",
] as const satisfies readonly (keyof LeadAttribution)[];

/** Únicos parámetros de URL que la atribución conserva (el resto puede traer datos personales). */
export const ATTRIBUTION_PARAMS: readonly [string, keyof LeadAttribution][] = [
  ["utm_source", "utmSource"],
  ["utm_medium", "utmMedium"],
  ["utm_campaign", "utmCampaign"],
  ["utm_term", "utmTerm"],
  ["utm_content", "utmContent"],
  ["gclid", "gclid"],
  ["gbraid", "gbraid"],
  ["wbraid", "wbraid"],
  ["fbclid", "fbclid"],
  ["msclkid", "msclkid"],
];

export const ATTRIBUTION_MAX = 300;

const ALLOWED_QUERY = new Set(ATTRIBUTION_PARAMS.map(([param]) => param));

/** drkalsow.com y cualquier subdominio: navegación interna, no fuente. */
export function isInternalHost(hostname: string) {
  const h = hostname.toLowerCase();
  return h === "drkalsow.com" || h.endsWith(".drkalsow.com");
}

/** Path + solo los parámetros utm_* / click IDs conocidos. "" si no se puede leer. */
export function minimizePath(value: string): string {
  try {
    const url = new URL(value, "https://drkalsow.invalid");
    const kept = new URLSearchParams();
    for (const [k, v] of url.searchParams) {
      if (ALLOWED_QUERY.has(k)) kept.append(k, v);
    }
    const query = kept.toString();
    return url.pathname + (query ? `?${query}` : "");
  } catch {
    return "";
  }
}

/** Referrer reducido a origin: el path y la query pueden traer datos personales. */
export function minimizeReferrer(value: string): string {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.origin : "";
  } catch {
    return "";
  }
}

/** Una línea: sin saltos ni caracteres de control (evita inyectar líneas en el mail). */
export function oneLine(value: string) {
  return value.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/ {2,}/g, " ").trim();
}

/**
 * Sanea una atribución de origen no confiable: solo claves conocidas, strings
 * de una línea y ≤300, landingPage/page/referrer minimizados, referrer interno
 * descartado. Devuelve undefined si no queda nada.
 */
export function normalizeAttribution(input: unknown): LeadAttribution | undefined {
  if (!input || typeof input !== "object") return undefined;
  const raw = input as Record<string, unknown>;
  const attr: LeadAttribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const v = raw[key];
    if (typeof v !== "string" || !v.trim()) continue;
    let clean = oneLine(v).slice(0, ATTRIBUTION_MAX);
    if (key === "page") clean = minimizePath(clean).split("?")[0];
    else if (key === "landingPage") clean = minimizePath(clean).slice(0, ATTRIBUTION_MAX);
    else if (key === "referrer") {
      clean = minimizeReferrer(clean);
      if (clean && isInternalHost(new URL(clean).hostname)) clean = "";
    }
    if (clean) attr[key] = clean;
  }
  return Object.keys(attr).length ? attr : undefined;
}
