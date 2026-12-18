import { useState } from 'react'
import { X, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import WebhookEventPicker from '@/components/settings/WebhookEventPicker'
import { useUpdateWebhook } from '@/hooks/useSettings'
import type { Webhook } from '@/types'

interface Props {
  webhook: Webhook
  onClose: () => void
}

export default function WebhookEditModal({ webhook, onClose }: Props) {
  const [url, setUrl] = useState(webhook.url)
  const [desc, setDesc] = useState(webhook.description ?? '')
  const [events, setEvents] = useState<string[]>(webhook.events)
  const updateWebhook = useUpdateWebhook()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!url.trim() || events.length === 0) return
    updateWebhook.mutate(
      { id: webhook.id, data: { url: url.trim(), description: desc.trim(), events } },
      {
        onSuccess: () => {
          toast.success('Webhook updated')
          onClose()
        },
      },
    )
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white dark:bg-[#0b1220] rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e8ebe8] dark:border-white/10 sticky top-0 bg-white dark:bg-[#0b1220] z-10">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Edit webhook</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="btn-ghost w-7 h-7 p-0 flex items-center justify-center rounded-lg">
            <X size={14} className="text-gray-400 dark:text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">Endpoint URL *</label>
            <input type="url" required className="input w-full h-9 text-sm" value={url} onChange={(e) => setUrl(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description (optional)</label>
            <input className="input w-full h-9 text-sm" value={desc} onChange={(e) => setDesc(e.target.value)} />
          </div>

          <WebhookEventPicker selected={events} onChange={setEvents} />
          {events.length === 0 && <p className="text-xs text-red-500 dark:text-red-400">Select at least one event.</p>}

          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={onClose} className="btn btn-outline h-9 px-4 text-sm">Cancel</button>
            <button type="submit" disabled={!url.trim() || events.length === 0 || updateWebhook.isPending} className="btn-primary h-9 px-4 text-sm flex items-center gap-1.5">
              {updateWebhook.isPending && <Loader2 size={14} className="animate-spin" />}
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
