// Campaign variable sources. A mapping value is one of these keys,
// `fixed:<text>`, or `customField:<field name>`.
export const VARIABLE_SOURCE_OPTIONS = [
  { value: 'contactName', label: 'Contact name', sample: 'Rohit Sharma' },
  { value: 'contactPhone', label: 'Contact phone', sample: '+91 98765 43210' },
  { value: 'contactEmail', label: 'Contact email', sample: 'rohit@example.com' },
  { value: 'company', label: 'Company name', sample: 'Acme Corp' },
  { value: 'customField', label: 'Custom field', sample: '' },
  { value: 'fixed', label: 'Fixed / custom text', sample: '' },
]

/** Split a mapping value into its dropdown source and typed detail. */
export function parseSource(value: string): { source: string; detail: string } {
  const match = /^(fixed|customField):([\s\S]*)$/.exec(value)
  return match ? { source: match[1], detail: match[2] } : { source: value, detail: '' }
}

export const buildSource = (source: string, detail = '') =>
  source === 'fixed' || source === 'customField' ? `${source}:${detail}` : source

export const isMapped = (value = '') =>
  !!value && value !== 'fixed:' && value !== 'customField:'

export function previewValue(value: string): string {
  const { source, detail } = parseSource(value)
  if (source === 'fixed') return detail
  if (source === 'customField') return detail ? `[${detail}]` : ''
  return VARIABLE_SOURCE_OPTIONS.find(o => o.value === source)?.sample ?? value
}

export function sourceLabel(value: string): string {
  const { source, detail } = parseSource(value)
  if (source === 'fixed') return `"${detail}"`
  const label = VARIABLE_SOURCE_OPTIONS.find(o => o.value === source)?.label ?? value
  return detail ? `${label}: ${detail}` : label
}

/** Starting mapping from the variable types chosen when the template was created. */
export function defaultMapping(
  variables: string[],
  types: Record<string, string> = {},
  samples: Record<string, string> = {},
): Record<string, string> {
  const result: Record<string, string> = {}
  variables.forEach(v => {
    const key = v.replace(/[{}]/g, '')
    const type = types[key]
    if (type === 'custom') result[v] = buildSource('fixed', samples[key])
    else if (VARIABLE_SOURCE_OPTIONS.some(o => o.value === type)) result[v] = buildSource(type)
  })
  return result
}
