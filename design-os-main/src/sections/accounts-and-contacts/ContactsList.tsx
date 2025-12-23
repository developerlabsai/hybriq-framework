import { useState } from 'react'
import data from '@/../product/sections/accounts-and-contacts/data.json'
import { ContactsList } from './components/ContactsList'
import type { Contact, Owner } from '@/../product/sections/accounts-and-contacts/types'

export default function ContactsListPreview() {
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  return (
    <ContactsList
      contacts={data.contacts as Contact[]}
      owners={data.owners as Owner[]}
      selectedIds={selectedIds}
      onSelectionChange={setSelectedIds}
      onView={(id) => console.log('View contact:', id)}
      onEdit={(id) => console.log('Edit contact:', id)}
      onDelete={(ids) => console.log('Delete contacts:', ids)}
      onAssignOwner={(ids, ownerId) => console.log('Assign owner:', ownerId, 'to:', ids)}
      onUpdateStatus={(ids, status) => console.log('Update status:', status, 'for:', ids)}
      onAddToCampaign={(ids) => console.log('Add to campaign:', ids)}
    />
  )
}
