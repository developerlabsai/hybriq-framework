import data from '@/../product/sections/accounts-and-contacts/data.json'
import { AccountDetail } from './components/AccountDetail'
import type { Account, Contact, Activity, Opportunity, Owner } from '@/../product/sections/accounts-and-contacts/types'

export default function AccountDetailPreview() {
  // Use the first account for the preview
  const account = data.accounts[0] as Account

  // Filter contacts for this account
  const contacts = data.contacts.filter((c) => c.accountId === account.id) as Contact[]

  // Filter activities for this account
  const activities = data.activities.filter((a) => a.accountId === account.id) as Activity[]

  // Filter opportunities for this account
  const opportunities = data.opportunities.filter((o) => o.accountId === account.id) as Opportunity[]

  return (
    <AccountDetail
      account={account}
      contacts={contacts}
      activities={activities}
      opportunities={opportunities}
      owners={data.owners as Owner[]}
      onUpdate={(updates) => console.log('Update account:', updates)}
      onAssignOwner={(ownerId) => console.log('Assign owner:', ownerId)}
      onAddContact={() => console.log('Add contact')}
      onViewContact={(id) => console.log('View contact:', id)}
      onViewOpportunity={(id) => console.log('View opportunity:', id)}
    />
  )
}
