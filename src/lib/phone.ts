export const COUNTRY_CODES = [
  { code: '91', label: '🇮🇳 India (+91)' },
  { code: '1', label: '🇺🇸 US / Canada (+1)' },
  { code: '44', label: '🇬🇧 UK (+44)' },
  { code: '971', label: '🇦🇪 UAE (+971)' },
  { code: '966', label: '🇸🇦 Saudi Arabia (+966)' },
  { code: '65', label: '🇸🇬 Singapore (+65)' },
  { code: '61', label: '🇦🇺 Australia (+61)' },
  { code: '92', label: '🇵🇰 Pakistan (+92)' },
  { code: '880', label: '🇧🇩 Bangladesh (+880)' },
  { code: '977', label: '🇳🇵 Nepal (+977)' },
]

export const PHONE_FORMAT = /^\d{8,15}$/

/**
 * Returns digits only (no "+"), with the default country code prepended when the
 * number looks local. Numbers starting with "+" or "00" are treated as already
 * international. Local = up to 10 digits after removing a leading trunk "0".
 */
export function normalizePhone(raw: string, defaultCountryCode = ''): string {
  const trimmed = (raw ?? '').trim()
  if (!trimmed) return ''
  const digits = trimmed.replace(/\D/g, '')
  if (trimmed.startsWith('+')) return digits
  if (digits.startsWith('00')) return digits.slice(2)
  if (!defaultCountryCode) return digits
  const local = digits.replace(/^0+/, '')
  if (local.length <= 10) return defaultCountryCode + local
  return digits
}
