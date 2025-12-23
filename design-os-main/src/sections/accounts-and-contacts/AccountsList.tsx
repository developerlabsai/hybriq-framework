import { useState } from 'react'
import data from '@/../product/sections/accounts-and-contacts/data.json'
import { AccountsList } from './components/AccountsList'
import type { Account, Owner } from '@/../product/sections/accounts-and-contacts/types'

export default function AccountsListPreview() {
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  return (
    <AccountsList
      accounts={data.accounts as Account[]}
      owners={data.owners as Owner[]}
      selectedIds={selectedIds}
      onSelectionChange={setSelectedIds}
      onView={(id) => console.log('View account:', id)}
      onEdit={(id) => console.log('Edit account:', id)}
      onDelete={(ids) => console.log('Delete accounts:', ids)}
      onAssignOwner={(ids, ownerId) => console.log('Assign owner:', ownerId, 'to:', ids)}
      onUpdateStatus={(ids, status) => console.log('Update status:', status, 'for:', ids)}
      onAddToCampaign={(ids) => console.log('Add to campaign:', ids)}
    />
  )
}
