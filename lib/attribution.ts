export const attributionParamKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
] as const;

export type AttributionParamKey = (typeof attributionParamKeys)[number];
export type Attribution = Record<AttributionParamKey, string>;

export const ATTRIBUTION_STORAGE_KEY = "lap_attribution";

const valueMax = 180;

type AttributionStorage = Pick<Storage, "getItem" | "setItem">;

export function emptyAttribution(): Attribution {
  return {
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_term: "",
    utm_content: "",
    gclid: "",
    gbraid: "",
    wbraid: "",
    fbclid: "",
    msclkid: "",
  };
}

const clip = (input: unknown) => (typeof input === "string" ? input.trim().slice(0, valueMax) : "");

export function hasAttribution(values: Attribution) {
  return attributionParamKeys.some((key) => values[key] !== "");
}

export function parseAttributionSearch(search: string): Attribution {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const values = emptyAttribution();
  for (const key of attributionParamKeys) values[key] = clip(params.get(key) ?? "");
  return values;
}

function parseStoredAttribution(raw: string | null): Attribution {
  if (!raw) return emptyAttribution();
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return emptyAttribution();
    const record = parsed as Record<string, unknown>;
    const values = emptyAttribution();
    for (const key of attributionParamKeys) values[key] = clip(record[key]);
    return values;
  } catch {
    return emptyAttribution();
  }
}

export function readStoredAttribution(storage: AttributionStorage): Attribution {
  try {
    return parseStoredAttribution(storage.getItem(ATTRIBUTION_STORAGE_KEY));
  } catch {
    return emptyAttribution();
  }
}

export function captureAttribution({ search, storage }: { search: string; storage: AttributionStorage }): Attribution {
  const stored = readStoredAttribution(storage);
  if (hasAttribution(stored)) return stored;

  const incoming = parseAttributionSearch(search);
  if (!hasAttribution(incoming)) return stored;

  try {
    storage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(incoming));
  } catch {
    return incoming;
  }
  return incoming;
}

function browserStorage(): AttributionStorage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function captureLandingAttribution(): Attribution {
  const storage = browserStorage();
  if (!storage || typeof window === "undefined") return emptyAttribution();
  return captureAttribution({ search: window.location.search, storage });
}

export function getPersistedAttribution(): Attribution {
  const storage = browserStorage();
  if (!storage || typeof window === "undefined") return emptyAttribution();
  return captureAttribution({ search: window.location.search, storage });
}

let snapshot = emptyAttribution();
let snapshotJson = JSON.stringify(snapshot);

export function getAttributionSnapshot(): Attribution {
  const next = getPersistedAttribution();
  const nextJson = JSON.stringify(next);
  if (nextJson !== snapshotJson) {
    snapshot = next;
    snapshotJson = nextJson;
  }
  return snapshot;
}

export function getServerAttributionSnapshot(): Attribution {
  return emptyAttribution();
}

export function attributionLeadFields(values: Attribution = getPersistedAttribution()) {
  return {
    utmSource: values.utm_source,
    utmMedium: values.utm_medium,
    utmCampaign: values.utm_campaign,
    utmTerm: values.utm_term,
    utmContent: values.utm_content,
    gclid: values.gclid,
    gbraid: values.gbraid,
    wbraid: values.wbraid,
    fbclid: values.fbclid,
    msclkid: values.msclkid,
  };
}

export type AttributionLeadFields = ReturnType<typeof attributionLeadFields>;

export function readAttributionLeadFields(payload: Record<string, unknown>): AttributionLeadFields {
  return {
    utmSource: clip(payload.utmSource),
    utmMedium: clip(payload.utmMedium),
    utmCampaign: clip(payload.utmCampaign),
    utmTerm: clip(payload.utmTerm),
    utmContent: clip(payload.utmContent),
    gclid: clip(payload.gclid),
    gbraid: clip(payload.gbraid),
    wbraid: clip(payload.wbraid),
    fbclid: clip(payload.fbclid),
    msclkid: clip(payload.msclkid),
  };
}
