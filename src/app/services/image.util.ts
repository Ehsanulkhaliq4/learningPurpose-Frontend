import baseUrl from './helper';

export const DEFAULT_AVATAR = 'assets/boy.png';

/**
 * Profile values in the DB can be a legacy filename, an uploaded path,
 * a full URL or a data URL. Resolve all of them to something an <img> can use.
 */
export function profileImageUrl(value?: string | null): string {
  const raw = (value ?? '').trim();
  if (!raw || raw === 'default.png') {
    return DEFAULT_AVATAR;
  }
  if (/^(data:|https?:\/\/|blob:)/i.test(raw)) {
    return raw;
  }
  if (raw.startsWith('/')) {
    return `${baseUrl}${raw}`;
  }
  return `${baseUrl}/uploads/profiles/${raw}`;
}
