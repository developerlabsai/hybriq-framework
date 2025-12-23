# Application Shell Specification

## Overview
StackGTM uses a sidebar navigation pattern optimized for BDR/SDR workflows. The persistent left sidebar provides quick access to all major sections while maximizing content area for data-heavy views.

## Navigation Structure
- **Accounts & Contacts** → `/accounts` — Building icon
- **Lead Flow** → `/leads` — Inbox icon
- **ICP Radar** → `/radar` — Radar icon
- **Unibox** → `/inbox` — Mail icon
- **Partner Central** → `/partners` — Handshake icon
- (divider)
- **Notifications** → Bell icon with badge
- **Settings** → `/settings` — Gear icon
- **Help** → `/help` — Question mark icon

## User Menu
Located at the bottom of the sidebar. Displays:
- User avatar (initials fallback)
- User name
- User role/title
- Dropdown with: Profile, Preferences, Logout

## Layout Pattern
- Fixed-width sidebar (256px desktop, 72px collapsed)
- Sidebar on the left, content area fills remaining space
- Content area scrolls independently
- Sidebar remains fixed on scroll

## Responsive Behavior
- **Desktop (1024px+):** Full sidebar with icons and labels
- **Tablet (768px-1023px):** Collapsible sidebar, icons only when collapsed
- **Mobile (<768px):** Hidden sidebar, hamburger menu trigger, slide-out drawer overlay

## Design Notes
- Active nav item highlighted with primary color (blue) background
- Hover states use subtle slate background
- Section icons from lucide-react for consistency
- Notification badge shows unread count (emerald background)
- Dark mode supported with appropriate contrast adjustments
