# Accounts & Contacts Specification

## Overview
Core CRM foundation for managing companies and people with cloud-specific enrichment data. Provides list and detail views for accounts and contacts, bulk operations, org chart visualization, and activity tracking.

## User Flows
- Browse accounts list with search, sort, filter, pagination
- View account details with tabs: Contacts, Activity, Opportunities, Enrichment
- Browse contacts list with search, sort, filter, pagination
- View contact details with tabs: Activity, Sequences, Scoring
- Bulk select accounts/contacts for actions (add to campaign, update status, assign owner, delete)
- View org chart for an account showing reporting hierarchy
- Quick add contact to an account
- Assign owner to accounts/contacts (individual and bulk)

## UI Requirements
- Accounts list table with columns: name, industry, owner, last activity, tech stack badges, certifications, employee count
- Contacts list table with columns: name, title, account, owner, last activity, decision-maker score
- Bulk selection with checkboxes (select all, individual, select all across pages)
- Bulk actions toolbar (add to campaign, update status, assign owner, delete)
- Account detail page with 4 tabs: Contacts, Activity, Opportunities, Enrichment
- Contact detail page with 3 tabs: Activity, Sequences, Scoring
- Interactive org chart tree with expand/collapse, decision-maker badges, role indicators, quick actions on nodes
- Activity timeline component showing emails, calls, meetings, notes
- Owner assignment dropdown on detail pages
- Filter by owner on list pages

## Configuration
- shell: true
