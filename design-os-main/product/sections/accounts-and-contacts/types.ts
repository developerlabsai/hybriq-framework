// =============================================================================
// Data Types
// =============================================================================

export interface Owner {
  id: string
  name: string
  email: string
  role: string
}

export interface Account {
  id: string
  name: string
  industry: string
  website: string
  employeeCount: number
  ownerId: string
  ownerName: string
  status: 'active' | 'prospect' | 'churned'
  lastActivityAt: string
  techStack: string[]
  certifications: string[]
  complianceSignals: string[]
  annualRevenue: number
  fundingStage: string
  createdAt: string
}

export interface Contact {
  id: string
  accountId: string
  accountName: string
  firstName: string
  lastName: string
  email: string
  phone: string
  title: string
  department: string
  ownerId: string
  ownerName: string
  decisionMakerScore: number
  budgetAuthority: 'high' | 'medium' | 'low' | 'none'
  reportingTo: string | null
  lastActivityAt: string
  status: 'engaged' | 'active' | 'prospect' | 'inactive'
  linkedInUrl: string | null
  createdAt: string
}

export interface Opportunity {
  id: string
  accountId: string
  accountName: string
  name: string
  value: number
  stage: 'qualification' | 'discovery' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost'
  probability: number
  closeDate: string
  ownerId: string
  ownerName: string
  createdAt: string
}

export interface Activity {
  id: string
  type: 'email' | 'call' | 'meeting' | 'note' | 'linkedin'
  direction: 'inbound' | 'outbound' | null
  subject: string
  preview: string
  contactId: string | null
  contactName: string | null
  accountId: string
  accountName: string
  ownerId: string
  ownerName: string
  timestamp: string
}

export interface Sequence {
  id: string
  name: string
  description: string
  status: 'active' | 'paused' | 'archived'
  steps: number
  enrolledCount: number
  completedCount: number
  replyRate: number
  createdAt: string
}

export interface SequenceEnrollment {
  id: string
  sequenceId: string
  sequenceName: string
  contactId: string
  contactName: string
  currentStep: number
  totalSteps: number
  status: 'active' | 'completed' | 'paused' | 'bounced' | 'replied'
  enrolledAt: string
  lastStepAt: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface AccountsListProps {
  /** List of accounts to display */
  accounts: Account[]
  /** List of owners for filtering and assignment */
  owners: Owner[]
  /** Currently selected account IDs for bulk actions */
  selectedIds?: string[]
  /** Called when user selects/deselects accounts */
  onSelectionChange?: (ids: string[]) => void
  /** Called when user wants to view an account's details */
  onView?: (id: string) => void
  /** Called when user wants to edit an account */
  onEdit?: (id: string) => void
  /** Called when user wants to delete accounts */
  onDelete?: (ids: string[]) => void
  /** Called when user wants to assign owner to accounts */
  onAssignOwner?: (ids: string[], ownerId: string) => void
  /** Called when user wants to update status of accounts */
  onUpdateStatus?: (ids: string[], status: Account['status']) => void
  /** Called when user wants to add accounts to a campaign */
  onAddToCampaign?: (ids: string[]) => void
}

export interface AccountDetailProps {
  /** The account to display */
  account: Account
  /** Contacts belonging to this account */
  contacts: Contact[]
  /** Activities for this account */
  activities: Activity[]
  /** Opportunities for this account */
  opportunities: Opportunity[]
  /** List of owners for assignment dropdown */
  owners: Owner[]
  /** Called when user updates account data */
  onUpdate?: (data: Partial<Account>) => void
  /** Called when user assigns a new owner */
  onAssignOwner?: (ownerId: string) => void
  /** Called when user adds a new contact */
  onAddContact?: () => void
  /** Called when user views a contact */
  onViewContact?: (id: string) => void
  /** Called when user views an opportunity */
  onViewOpportunity?: (id: string) => void
}

export interface ContactsListProps {
  /** List of contacts to display */
  contacts: Contact[]
  /** List of owners for filtering and assignment */
  owners: Owner[]
  /** Currently selected contact IDs for bulk actions */
  selectedIds?: string[]
  /** Called when user selects/deselects contacts */
  onSelectionChange?: (ids: string[]) => void
  /** Called when user wants to view a contact's details */
  onView?: (id: string) => void
  /** Called when user wants to edit a contact */
  onEdit?: (id: string) => void
  /** Called when user wants to delete contacts */
  onDelete?: (ids: string[]) => void
  /** Called when user wants to assign owner to contacts */
  onAssignOwner?: (ids: string[], ownerId: string) => void
  /** Called when user wants to update status of contacts */
  onUpdateStatus?: (ids: string[], status: Contact['status']) => void
  /** Called when user wants to add contacts to a campaign/sequence */
  onAddToCampaign?: (ids: string[]) => void
}

export interface ContactDetailProps {
  /** The contact to display */
  contact: Contact
  /** Activities for this contact */
  activities: Activity[]
  /** Sequence enrollments for this contact */
  enrollments: SequenceEnrollment[]
  /** List of owners for assignment dropdown */
  owners: Owner[]
  /** Called when user updates contact data */
  onUpdate?: (data: Partial<Contact>) => void
  /** Called when user assigns a new owner */
  onAssignOwner?: (ownerId: string) => void
  /** Called when user views the parent account */
  onViewAccount?: () => void
  /** Called when user enrolls contact in a sequence */
  onEnrollInSequence?: (sequenceId: string) => void
  /** Called when user removes contact from a sequence */
  onRemoveFromSequence?: (enrollmentId: string) => void
}

export interface OrgChartProps {
  /** Contacts to display in the org chart */
  contacts: Contact[]
  /** Called when user clicks on a contact node */
  onSelectContact?: (id: string) => void
  /** Called when user wants to view contact details */
  onViewContact?: (id: string) => void
  /** Called when user wants to email a contact */
  onEmailContact?: (id: string) => void
  /** Called when user wants to add a contact to the org */
  onAddContact?: (reportingTo?: string) => void
}

export interface ActivityTimelineProps {
  /** Activities to display in the timeline */
  activities: Activity[]
  /** Called when user wants to view full activity details */
  onViewActivity?: (id: string) => void
  /** Called when user wants to log a new activity */
  onLogActivity?: (type: Activity['type']) => void
}

export interface BulkActionsToolbarProps {
  /** Number of items selected */
  selectedCount: number
  /** Called when user cancels selection */
  onCancel?: () => void
  /** Called when user wants to add to campaign */
  onAddToCampaign?: () => void
  /** Called when user wants to update status */
  onUpdateStatus?: () => void
  /** Called when user wants to assign owner */
  onAssignOwner?: () => void
  /** Called when user wants to delete selected items */
  onDelete?: () => void
}
