# Data Model

## Entities

### Account
A company being prospected or managed. Contains cloud tech stack detection, vendor certifications (AWS/Azure/GCP), compliance signals, and enrichment data. The foundation for all sales and partner activities.

### Contact
A person at an account. Includes decision-maker scoring, role/title, budget authority level, and engagement history across all channels.

### Lead
An inbound opportunity from any source. When processed, creates or links to existing Account and Contact records. Tracks source attribution and conversion status.

### LeadSource
A channel or origin where leads come from. Examples: lead gen agency, vendor program (AWS, Microsoft), partner referral, website form, event registration.

### WebVisit
A tracked website session captured by ICP Radar. Records which pages were viewed, intent signals based on page content, session depth, and return visit patterns.

### Message
An email or LinkedIn communication. Part of the unified inbox (Unibox). Tracks send/receive status, threading, and association to sequences.

### Sequence
An automated multi-touch outreach campaign. Defines the cadence, channels (email, LinkedIn), and messaging for enrolled contacts.

### Partner
An external organization for co-sell activities. Includes resellers, distributors, and vendor partners (AWS, Microsoft, Google). Tracks partner tier and performance.

### Opportunity
A qualified deal being actively worked. May be co-sold with partners. Tracks stage, value, and attribution to lead sources and partners.

## Relationships

- Account has many Contacts
- Account has many Leads
- Account has many WebVisits
- Account has many Opportunities
- Contact belongs to Account
- Contact has many Messages
- Contact has many Leads
- Lead belongs to LeadSource
- Lead links to Account and Contact (creates if not exists)
- Message belongs to Contact
- Message may belong to Sequence
- Sequence has many Messages
- Sequence has many Contacts (enrolled)
- Opportunity belongs to Account
- Opportunity may link to Partner (co-sell)
- Partner has many Opportunities (co-sell pipeline)
- WebVisit belongs to Account
