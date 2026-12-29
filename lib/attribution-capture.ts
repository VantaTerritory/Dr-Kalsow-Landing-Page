import {
  ATTRIBUTION_MAX,
  ATTRIBUTION_PARAMS,
  ATTRIBUTION_URL_MAX,
  isInternalHost,
  minimizePath,
  minimizeReferrer,
  minimizeUrl,
  normalizeAttribution,
  type LeadAttribution,
} from "./lead-attribution";

// Captura en el navegador (solo cliente). Se guarda la PRIMERA entrada de la
// sesión, que es la que trae los UTM; la reemplaza solo una URL que vuelve a
// traer utm_* / click IDs (otro anuncio en la misma sesión).
//
// Consentimiento (dic-2026): el banner de esta LP gatea Consent Mode (tags de
// Google) y la carga del Pixel; no cubre almacenamiento first-party. Esto es
// first-party, queda en sessionStorage y solo llega al mail de la clínica, así
// que se captura siempre. Nunca se pasa a tracking.ts, CAPI ni dataLayer.

const KEY = "drkalsow-lp:attribution";

/** Respaldo en memoria si sessionStorage está bloqueado (modo privado, etc.). */
let memory: LeadAttribution | null = null;

function read(): LeadAttribution | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) return normalizeAttribution(JSON.parse(raw)) ?? null;
  } catch {
    // Storage bloqueado o JSON roto: se usa la memoria.
  }
  return memory;
}

/** Atribución de la URL actual, sin escribir nada. */
function fromLocation(): LeadAttribution {
  const url = new URL(window.location.href);
  const data: LeadAttribution = {
    landingPage: minimizePath(url.pathname + url.search).slice(0, ATTRIBUTION_URL_MAX),
    landingUrl: minimizeUrl(url.href).slice(0, ATTRIBUTION_URL_MAX),
  };
  for (const [param, key] of ATTRIBUTION_PARAMS) {
    const v = url.searchParams.get(param);
    if (v) data[key] = v.slice(0, ATTRIBUTION_MAX);
  }
  // Solo referrers externos: el interno no dice de dónde vino la visita.
  const referrer = document.referrer ? minimizeReferrer(document.referrer) : "";
  if (
    referrer &&
    referrer !== window.location.origin &&
    !isInternalHost(new URL(referrer).hostname)
  ) {
    data.referrer = referrer;
  }
  return data;
}

function isTagged() {
  const params = new URLSearchParams(window.location.search);
  return ATTRIBUTION_PARAMS.some(([param]) => params.get(param));
}

/** Atribución vigente sin efectos: la guardada o, si no hay, la de esta URL. */
export function peekAttribution(): LeadAttribution {
  if (isTagged()) return fromLocation();
  return read() ?? fromLocation();
}

/** Guarda la entrada de la sesión. Idempotente. */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  if (read() && !isTagged()) return;
  const data = fromLocation();
  memory = data;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Storage bloqueado: queda en memoria para esta carga de página.
  }
}

/** Atribución a adjuntar al envío: la de la sesión + `page` (pathname actual). */
export function currentAttribution(): LeadAttribution {
  captureAttribution();
  return { ...(read() ?? fromLocation()), page: window.location.pathname };
}
