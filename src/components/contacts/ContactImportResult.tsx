import { useMemo } from 'react'
import { AlertTriangle, CheckCircle, Download, XCircle } from 'lucide-react'
import type { ImportResult } from '@/types'

interface Props {
  result: ImportResult
  onClose: () => void
}

function downloadErrors(errors: NonNullable<ImportResult['errors']>) {
  const csv = ['row,reason', ...errors.map(e => `${e.row},"${e.reason.replace(/"/g, '""')}"`)].join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'contact-import-errors.csv'
  a.click()
  URL.revokeObjectURL(url)
}

export default function ContactImportResult({ result, onClose }: Props) {
  const errors = result.errors ?? []
  const imported = (result.imported ?? 0) + (result.updated ?? 0)
  const skipped = result.skipped ?? 0
  const failed = result.failed ?? errors.length
  const total = result.totalRows ?? imported + skipped + failed

  const allFailed = total > 0 && imported === 0 && failed >= total
  const hasIssues = failed > 0

  // Group identical reasons so 1000 errors collapse into a few insights.
  const groups = useMemo(() => {
    const map = new Map<string, number[]>()
    errors.forEach(e => map.set(e.reason, [...(map.get(e.reason) ?? []), e.row]))
    return [...map.entries()].sort((a, b) => b[1].length - a[1].length)
  }, [errors])

  const missingFields = groups.some(([reason]) => /missing|phone|name/i.test(reason))

  const Icon = allFailed ? XCircle : hasIssues ? AlertTriangle : CheckCircle
  const tone = allFailed
    ? 'bg-red-50 dark:bg-red-950/30 text-red-500'
    : hasIssues
      ? 'bg-yellow-50 dark:bg-yellow-950/30 text-yellow-600'
      : 'bg-[#e8f5ee] dark:bg-emerald-950/30 text-[#1a5c3a]'
  const title = allFailed ? 'Import failed' : hasIssues ? 'Imported with errors' : 'Import complete! 🎉'

  return (
    <div className="flex flex-col items-center py-4 text-center">
      <div className={`w-16 h-16 rounded-full flex items-center justify-center ${tone}`}>
        <Icon size={32} />
      </div>
      <p className="text-xl font-bold text-gray-900 dark:text-white mt-4">{title}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
        {allFailed
          ? `None of the ${total.toLocaleString()} rows could be imported`
          : `${total.toLocaleString()} rows processed`}
      </p>

      <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-5 w-full max-w-sm">
        <div className="bg-[#e8f5ee] dark:bg-emerald-950/30 rounded-2xl p-3">
          <p className="text-xl font-bold text-[#1a5c3a]">{imported.toLocaleString()}</p>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">Imported</p>
        </div>
        <div className="bg-gray-100 dark:bg-white/10 rounded-2xl p-3">
          <p className="text-xl font-bold text-gray-600 dark:text-gray-400">{skipped.toLocaleString()}</p>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">Skipped</p>
        </div>
        <div className="bg-red-50 dark:bg-red-950/30 rounded-2xl p-3">
          <p className="text-xl font-bold text-red-500 dark:text-red-400">{failed.toLocaleString()}</p>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">Failed</p>
        </div>
      </div>

      {hasIssues && (
        <div className="w-full max-w-lg mt-5 text-left space-y-3">
          {missingFields && (
            <div className="bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-900 rounded-xl p-3 text-xs text-gray-700 dark:text-gray-300 space-y-1">
              <p className="font-semibold">How to fix your file</p>
              <ul className="list-disc pl-4 space-y-0.5">
                <li><b>Name</b> column must contain text only (e.g. <span className="font-mono">Rahul Sharma</span>), not numbers or phone values.</li>
                <li><b>Phone</b> column must be a number with country code (e.g. <span className="font-mono">919876543210</span> or <span className="font-mono">+919876543210</span>).</li>
                <li>Check that the columns are mapped correctly in the previous step — a swapped or wrong mapping makes every row fail.</li>
              </ul>
            </div>
          )}

          <div className="border border-[#e8ebe8] dark:border-white/10 rounded-xl overflow-hidden">
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 px-3 py-2 border-b border-[#f5f5f5] dark:border-white/10">
              Error summary
            </p>
            <div className="max-h-40 overflow-y-auto">
              {groups.map(([reason, rows]) => (
                <div key={reason} className="px-3 py-2 text-xs border-t border-[#f5f5f5] dark:border-white/10 first:border-t-0">
                  <div className="flex justify-between gap-3">
                    <span className="text-gray-800 dark:text-gray-200">{reason}</span>
                    <span className="font-semibold text-red-500 shrink-0">{rows.length.toLocaleString()} rows</span>
                  </div>
                  <p className="text-gray-400 mt-0.5 truncate">
                    Rows: {rows.slice(0, 8).join(', ')}{rows.length > 8 ? ` … +${rows.length - 8} more` : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-3 mt-6">
        <button className="btn btn-primary h-10 px-6" onClick={onClose}>
          {imported > 0 ? 'View imported contacts' : 'Close'}
        </button>
        {errors.length > 0 && (
          <button className="btn btn-outline h-10 px-5 flex items-center gap-2" onClick={() => downloadErrors(errors)}>
            <Download size={14} /> Error report
          </button>
        )}
      </div>
    </div>
  )
}
