import data from '@/../product/sections/accounts-and-contacts/data.json'
import { ContactDetail } from './components/ContactDetail'
import type { Contact, Activity, SequenceEnrollment, Owner } from '@/../product/sections/accounts-and-contacts/types'

export default function ContactDetailPreview() {
  // Use the first contact for the preview
  const contact = data.contacts[0] as Contact

  // Filter activities for this contact
  const activities = data.activities.filter((a) => a.contactId === contact.id) as Activity[]

  // Filter sequence enrollments for this contact
  const enrollments = data.sequenceEnrollments.filter((e) => e.contactId === contact.id) as SequenceEnrollment[]

  return (
    <ContactDetail
      contact={contact}
      activities={activities}
      enrollments={enrollments}
      owners={data.owners as Owner[]}
      onUpdate={(updates) => console.log('Update contact:', updates)}
      onAssignOwner={(ownerId) => console.log('Assign owner:', ownerId)}
      onViewAccount={() => console.log('View account:', contact.accountId)}
      onEnrollInSequence={(sequenceId) => console.log('Enroll in sequence:', sequenceId)}
      onRemoveFromSequence={(enrollmentId) => console.log('Remove from sequence:', enrollmentId)}
    />
  )
}
