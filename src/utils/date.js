// Station default branding and date helpers
export const DEFAULT_STATION_CAPTION = 'Thort Hub Station';

export function getStationDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

export function formatBottomStationText(
  caption = DEFAULT_STATION_CAPTION,
  dateText = getStationDateStr()
) {
  const c = (caption || DEFAULT_STATION_CAPTION).trim();
  const d = (dateText || getStationDateStr()).trim();
  if (!d) return c;
  if (c.includes(d)) return c;
  return `${c} • ${d}`;
}
