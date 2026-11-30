import { useState } from 'react'
import { Plus } from 'lucide-react'
import SettingsSection from '@/components/settings/SettingsSection'
import WebhookItem from '@/components/settings/WebhookItem'
import WebhookEventPicker from '@/components/settings/WebhookEventPicker'
import { useWebhooks, useCreateWebhook, useDeleteWebhook, useUpdateWebhook } from '@/hooks/useSettings'

const DEFAULT_EVENTS = ['message.received', 'message.sent', 'message.delivered', 'message.read', 'conversation.created', 'conversation.resolved']

export default function WebhookSettings() {
  const { data: webhooks = [] } = useWebhooks()
  const createWebhook = useCreateWebhook()
  const deleteWebhook = useDeleteWebhook()
  const updateWebhook = useUpdateWebhook()
  const [url, setUrl] = useState('')
  const [desc, setDesc] = useState('')
  const [selectedEvents, setSelectedEvents] = useState<string[]>(DEFAULT_EVENTS)

  function submit() {
    if (!url.trim()) return
    createWebhook.mutate({ url, description: desc, events: selectedEvents }, { onSuccess: () => { setUrl(''); setDesc(''); setSelectedEvents(DEFAULT_EVENTS) } })
  }

  return (
    <SettingsSection title="Webhooks" subtitle="Send real-time events to your server when things happen in Macropage Connect">
      {/* Add webhook */}
      <div className="bg-white dark:bg-[#0b1220] border border-[#e8ebe8] dark:border-white/10 rounded-2xl p-4 sm:p-6">
        <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-5">Add webhook endpoint</p>
        <div className="space-y-4 max-w-xl">
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">Endpoint URL *</label>
            <input type="url" className="input w-full h-9 text-sm" placeholder="https://yourapp.com/webhook" value={url} onChange={e => setUrl(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description (optional)</label>
            <input className="input w-full h-9 text-sm" placeholder="e.g. CRM sync webhook" value={desc} onChange={e => setDesc(e.target.value)} />
          </div>

          <WebhookEventPicker selected={selectedEvents} onChange={setSelectedEvents} />

          <button onClick={submit} disabled={!url.trim() || createWebhook.isPending} className="btn-primary h-10 text-sm flex items-center gap-1.5">
            <Plus size={14} /> Add webhook
          </button>
        </div>
      </div>

      {/* Existing webhooks */}
      {webhooks.length > 0 && (
        <div className="mt-6 space-y-4">
          {webhooks.map(wh => (
            <WebhookItem key={wh.id} webhook={wh} onDelete={id => deleteWebhook.mutate(id)} onToggle={(id, isEnabled) => updateWebhook.mutate({ id, data: { isEnabled } })} />
          ))}
        </div>
      )}
    </SettingsSection>
  )
}
