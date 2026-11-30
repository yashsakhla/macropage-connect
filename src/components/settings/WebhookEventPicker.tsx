import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const EVENT_GROUPS = [
  { group: 'Messages', events: ['message.received', 'message.sent', 'message.delivered', 'message.read', 'message.failed'] },
  { group: 'Conversations', events: ['conversation.created', 'conversation.assigned', 'conversation.resolved', 'conversation.status_changed'] },
  { group: 'Contacts', events: ['contact.created', 'contact.updated', 'contact.opted_out'] },
  { group: 'Campaigns', events: ['campaign.launched', 'campaign.completed', 'campaign.failed'] },
  { group: 'Templates', events: ['template.approved', 'template.rejected'] },
]

const ALL_EVENTS = EVENT_GROUPS.flatMap((g) => g.events)

interface Props {
  selected: string[]
  onChange: (events: string[]) => void
}

export default function WebhookEventPicker({ selected, onChange }: Props) {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({ Messages: true, Conversations: true })

  // A saved webhook may be subscribed to events this list doesn't know about.
  // Show them so they stay visible and can still be unchecked. Captured once
  // so an unchecked one doesn't disappear before the user saves.
  const [unknownEvents] = useState(() => selected.filter((ev) => !ALL_EVENTS.includes(ev)))
  const groups = unknownEvents.length > 0
    ? [...EVENT_GROUPS, { group: 'Other', events: unknownEvents }]
    : EVENT_GROUPS

  function toggleEvent(ev: string) {
    onChange(selected.includes(ev) ? selected.filter((x) => x !== ev) : [...selected, ev])
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-medium text-gray-700 dark:text-gray-300">Events to send</label>
        <div className="flex gap-3">
          <button type="button" onClick={() => onChange([...ALL_EVENTS, ...unknownEvents])} className="text-xs text-[#1a5c3a] hover:underline">Select all</button>
          <button type="button" onClick={() => onChange([])} className="text-xs text-gray-400 dark:text-gray-500 hover:underline">Deselect all</button>
        </div>
      </div>
      <div className="border border-[#e8ebe8] dark:border-white/10 rounded-xl overflow-hidden">
        {groups.map(({ group, events }) => (
          <div key={group} className="border-b border-[#f5f5f5] dark:border-white/5 last:border-0">
            <button type="button" onClick={() => setExpandedGroups((p) => ({ ...p, [group]: !p[group] }))} className="w-full flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-gray-600 dark:text-gray-400 bg-[#f7f8f6] dark:bg-[#0f1724] hover:bg-[#f0f5f1] dark:hover:bg-emerald-950/30">
              {group}
              {expandedGroups[group] ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
            {expandedGroups[group] && (
              <div className="px-4 py-2 space-y-2">
                {events.map((ev) => (
                  <label key={ev} className="flex items-center gap-2.5 cursor-pointer">
                    <input type="checkbox" checked={selected.includes(ev)} onChange={() => toggleEvent(ev)} className="accent-[#1a5c3a]" />
                    <code className="text-xs text-gray-700 dark:text-gray-300">{ev}</code>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
