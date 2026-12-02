export interface LeadAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
}

const STORAGE_KEY = 'obw_lead_attribution';

export function captureAttribution(): LeadAttribution {
  if (typeof window === 'undefined') return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const fresh: LeadAttribution = {};
    const keys: (keyof LeadAttribution)[] = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'gclid',
      'fbclid'
    ];

    let hasAny = false;
    for (const k of keys) {
      const val = params.get(k);
      if (val) {
        fresh[k] = val;
        hasAny = true;
      }
    }

    if (hasAny) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }

    const cached = sessionStorage.getItem(STORAGE_KEY);
    return cached ? (JSON.parse(cached) as LeadAttribution) : {};
  } catch {
    return {};
  }
}

export function formatAttributionLine(attr: LeadAttribution): string {
  const parts: string[] = [];
  if (attr.utm_source) parts.push(`src=${attr.utm_source}`);
  if (attr.utm_campaign) parts.push(`camp=${attr.utm_campaign}`);
  if (attr.gclid) parts.push('GoogleAds');
  if (attr.fbclid) parts.push('MetaAds');
  return parts.length > 0 ? `\n📊 Campaign: ${parts.join(' | ')}` : '';
}
