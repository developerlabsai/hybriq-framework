import { X, UserPlus, Tag, UserCheck, Trash2 } from 'lucide-react'
import type { BulkActionsToolbarProps } from '@/../product/sections/accounts-and-contacts/types'

export function BulkActionsToolbar({
  selectedCount,
  onCancel,
  onAddToCampaign,
  onUpdateStatus,
  onAssignOwner,
  onDelete,
}: BulkActionsToolbarProps) {
  return (
    <div className="px-6 py-3 bg-blue-50 dark:bg-blue-950/50 border-b border-blue-100 dark:border-blue-900 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={onCancel}
          className="p-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-600 dark:text-blue-400 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
          {selectedCount} selected
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onAddToCampaign}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
        >
          <UserPlus className="w-4 h-4" />
          <span className="hidden sm:inline">Add to Campaign</span>
        </button>

        <button
          onClick={onUpdateStatus}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
        >
          <Tag className="w-4 h-4" />
          <span className="hidden sm:inline">Update Status</span>
        </button>

        <button
          onClick={onAssignOwner}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
        >
          <UserCheck className="w-4 h-4" />
          <span className="hidden sm:inline">Assign Owner</span>
        </button>

        <div className="w-px h-6 bg-blue-200 dark:bg-blue-800 mx-1" />

        <button
          onClick={onDelete}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          <span className="hidden sm:inline">Delete</span>
        </button>
      </div>
    </div>
  )
}
