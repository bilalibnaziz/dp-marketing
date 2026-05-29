# DP Poster — Social Media Scheduling Desktop App
## Final Product Requirements & Build Guide (.md)

**Project Name:** DP Poster  
**Company/Brand:** Designer Panda  
**Product Type:** Offline-first social media planning, approval, scheduling, and posting desktop app  
**Framework:** Electron + React  
**UI Stack:** React + TypeScript + Tailwind CSS + shadcn/ui  
**Design Inspiration:** Buffer pricing/dashboard style — clean, light, premium, minimal, spacious, soft borders, dark green/charcoal typography, pale green accent  
**Primary Goal:** Build a Hootsuite/Buffer-style app for Designer Panda to manage client social media posts, captions, calendars, approvals, and future auto-posting.

---

# 1. Product Vision

DP Poster is a premium desktop command center for agencies, social media managers, and small businesses.

The app should help Designer Panda manage all client content from one place:

- Plan posts
- Upload creatives
- Write captions
- Schedule content
- Get client approval
- Track status
- Export monthly calendars
- Prepare posts for publishing
- Sync online when available
- Later connect to social media APIs for auto-posting

This should not look like a random admin dashboard. It should feel like a polished SaaS product similar to Buffer, Metricool, Hootsuite, and Later, but with Designer Panda’s clean agency taste.

---

# 2. Core Build Direction

Build the app in:

- Electron
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- SQLite for local offline storage
- Optional future backend sync using Node/NestJS or Next.js API
- Optional cloud worker for true scheduled auto-posting

Important:

The first version should be **offline-first**. The user can create clients, campaigns, posts, captions, and schedules without internet.

Actual publishing to Facebook, Instagram, TikTok, YouTube, LinkedIn, etc. requires official APIs and internet. For now, V1 should prepare everything and support manual/export workflow. V2 can connect APIs.

---

# 3. Design Style Reference

Use the visual feeling of Buffer’s pricing page:

- Light warm off-white background
- Very clean layout
- Large bold typography
- Spacious sections
- Rounded but not over-rounded cards
- Thin dark borders
- Soft green accent
- Dark charcoal text
- No heavy gradients
- No fake AI style
- No clutter
- No unnecessary icons
- Premium SaaS feeling

## Suggested Colors

Use this theme:

```css
:root {
  --background: #f7f8f3;
  --surface: #ffffff;
  --surface-soft: #f1f4ec;
  --text-main: #1f2f2b;
  --text-muted: #5f6c66;
  --border: #d8ded2;
  --border-dark: #1f2f2b;
  --primary: #1f3a34;
  --primary-hover: #172c27;
  --accent: #b7ee9b;
  --accent-soft: #e7f7dc;
  --danger: #d94b4b;
  --warning: #e0a738;
  --success: #3f9b56;
}
```

## Tailwind Theme Direction

Use:

- Background: `#f7f8f3`
- Main text: `#1f2f2b`
- Primary button: dark green `#1f3a34`
- Accent pill: light green `#b7ee9b`
- Cards: white with thin border
- Border: soft gray/green
- Radius: `rounded-2xl`
- Shadows: very soft, almost invisible
- Avoid strong drop shadows

---

# 4. App Positioning

DP Poster should be positioned as:

**“Offline-first social media management desktop app for agencies, built for planning, approvals, scheduling, and reports.”**

Main tagline:

**Plan, approve, schedule, and manage every client post from one calm desktop workspace.**

Short tagline options:

- Social media control center for agencies
- Plan posts. Approve faster. Publish smarter.
- Your offline-first content calendar
- A cleaner way to manage client content
- Built for agencies that manage many brands

---

# 5. Main Modules

## 5.1 Dashboard

The dashboard should show:

- Total clients
- Posts scheduled this week
- Pending approvals
- Draft posts
- Published/manual posted count
- Failed/needs attention posts
- Upcoming content calendar preview
- Quick create post button
- Quick create client button

Design:

Use clean stat cards with thin borders. No heavy colors. Similar Buffer card layout.

Example cards:

- Clients
- Scheduled
- Pending Approval
- Drafts
- Ready to Post
- This Week

Each card should have:

- Label
- Large number
- Small description
- Optional status pill

---

## 5.2 Clients / Brands

Each client should have a profile.

Client fields:

- Client name
- Brand name
- Business category
- Logo
- Primary color
- Secondary color
- Website
- Facebook page link
- Instagram link
- TikTok link
- LinkedIn link
- YouTube link
- Google Business link
- Contact person
- WhatsApp number
- Email
- Package type
- Monthly post quantity
- Monthly retainer
- Notes

Client page should show:

- Brand overview
- Social channels
- Content plan
- Pending approvals
- Upcoming posts
- Monthly reports
- Files/creative assets

---

## 5.3 Content Calendar

Calendar is the heart of the app.

Views:

- Month view
- Week view
- List view
- Board/Kanban view

Post statuses:

- Idea
- Draft
- Designed
- Waiting for Approval
- Approved
- Scheduled
- Posted
- Failed
- Rejected
- Revision Needed

Calendar card should show:

- Client
- Platform
- Post type
- Date/time
- Status
- Thumbnail
- Caption preview

Post types:

- Image post
- Carousel
- Reel
- Story
- Short video
- Text post
- Blog/share post
- Offer post
- Festival post
- Product post
- Testimonial post

---

## 5.4 Post Composer

The post composer should allow:

- Select client
- Select social platforms
- Upload image/video
- Add caption
- Add hashtags
- Add first comment
- Select post type
- Select campaign
- Select date/time
- Save as draft
- Mark for approval
- Schedule
- Export caption
- Copy caption
- Preview post

Fields:

- Client
- Campaign
- Platforms
- Media
- Caption
- Hashtags
- First comment
- Date
- Time
- Status
- Internal notes
- Client notes

Important UX:

The composer should be clean and wide. Do not make it cramped.

Layout idea:

Left side:
- Media upload / preview

Right side:
- Caption editor
- Platform selector
- Schedule options
- Approval status

Bottom:
- Save draft
- Send for approval
- Schedule
- Export

---

## 5.5 AI Caption Assistant

Add AI features later, but design the space from V1.

AI assistant should help with:

- Caption generation
- Hashtag generation
- Urdu caption
- English caption
- Roman Urdu caption
- Restaurant/cafe/bakery style captions
- Festival captions
- Offer captions
- Short versions
- Premium brand tone
- Friendly casual tone
- Call-to-action suggestions

AI panel should not dominate the UI. It should be a side panel or modal.

Example prompt options:

- Make it more premium
- Make it short
- Make it friendly
- Add CTA
- Add hashtags
- Translate to Urdu
- Make it restaurant style
- Make it Eid campaign style

---

## 5.6 Approval System

Approval workflow:

1. Designer creates post
2. Content writer adds caption
3. Manager reviews
4. Client approves or requests changes
5. Post becomes scheduled or ready to publish

Approval statuses:

- Internal Draft
- Internal Review
- Sent to Client
- Approved by Client
- Rejected by Client
- Revision Required

Each approval should store:

- Reviewer name
- Comment
- Status
- Date/time
- Version number

V1 can use local approval only.

V2 can include:

- Shareable approval link
- Client portal
- WhatsApp approval
- Email approval

---

## 5.7 Media Library

Media library should store creative assets per client.

Features:

- Upload image
- Upload video
- Upload PDF
- Upload brand guidelines
- Add tags
- Search files
- Filter by client
- Filter by campaign
- Filter by platform
- Preview file
- Reuse media in posts

Folder logic:

- Client
- Month
- Campaign
- Platform
- Post type

---

## 5.8 Reports

V1 reports can be manual/offline.

Report fields:

- Total posts created
- Total posts scheduled
- Total posts posted
- Pending approvals
- Rejected posts
- Campaign summary
- Platform-wise summary
- Monthly content calendar export

V2 with APIs can show:

- Reach
- Impressions
- Likes
- Comments
- Shares
- Saves
- Clicks
- Engagement rate
- Follower growth
- Best performing post

Export formats:

- PDF
- CSV
- Excel
- PNG calendar snapshot

---

## 5.9 Settings

Settings should include:

- Agency profile
- Designer Panda logo
- Contact details
- Default time zone
- Default posting times
- Default hashtags
- Brand theme
- Local database backup
- Export data
- Import data
- API connections
- Team roles

---

# 6. Navigation Structure

Use a clean left sidebar.

Sidebar items:

- Dashboard
- Calendar
- Posts
- Clients
- Media Library
- Approvals
- Reports
- AI Assistant
- Settings

Top bar:

- Search
- Current workspace
- Add post button
- Sync status
- User profile

Top bar should have glass/light blur if needed, but keep it subtle.

---

# 7. App Screens

## 7.1 Login / Local Workspace Screen

Since V1 can be local:

- Create workspace
- Open existing workspace
- Backup/restore database
- Optional login later

Screen style:

Large title:
**Welcome to DP Poster**

Subtitle:
**Manage every client post from one offline-first workspace.**

Buttons:

- Create Workspace
- Open Workspace
- Restore Backup

---

## 7.2 Dashboard Screen

Hero header:

**Good morning, Bilal**
**Here’s what needs your attention today.**

Cards:

- 12 posts scheduled this week
- 6 waiting for approval
- 4 drafts need captions
- 3 clients active this month

Sections:

- Today’s posts
- Pending approvals
- Upcoming schedule
- Recent clients

---

## 7.3 Calendar Screen

Header:

- Month selector
- View toggle: Month / Week / List / Board
- Filter: Client / Platform / Status
- New Post button

Calendar cards:

Use small thumbnails, platform label, and status pill.

---

## 7.4 Posts Screen

Table/list with filters:

Columns:

- Thumbnail
- Post title
- Client
- Platforms
- Date/time
- Status
- Assigned to
- Last updated
- Actions

Actions:

- Edit
- Duplicate
- Preview
- Copy caption
- Export
- Delete

---

## 7.5 Client Detail Screen

Header:

- Client logo
- Client name
- Category
- Package
- Status

Tabs:

- Overview
- Posts
- Calendar
- Media
- Approvals
- Reports
- Notes
- Settings

---

## 7.6 Post Detail / Composer Screen

Sections:

- Media preview
- Caption editor
- Platform preview
- Scheduling
- Approval comments
- Version history
- Internal notes

---

## 7.7 Reports Screen

Cards:

- Monthly output
- Approval speed
- Post status breakdown
- Platform breakdown

Buttons:

- Export PDF
- Export CSV
- Generate client report

---

# 8. UI Components

Use shadcn/ui components:

- Button
- Card
- Input
- Textarea
- Select
- Dialog
- Sheet
- Tabs
- Badge
- DropdownMenu
- Calendar
- Popover
- Tooltip
- Avatar
- Table
- Checkbox
- Switch
- Separator
- ScrollArea
- Command
- Toast/Sonner

Custom components:

- AppSidebar
- Topbar
- StatCard
- ClientCard
- PostCard
- StatusBadge
- PlatformBadge
- CalendarPostCard
- MediaUploader
- CaptionEditor
- ApprovalTimeline
- EmptyState
- SectionHeader
- FilterBar
- SyncStatusBadge

---

# 9. Typography

Use font similar to Buffer:

Recommended:

- Inter
- Geist Sans
- Plus Jakarta Sans
- Product Sans if legally available in your own environment

Use:

- Big headings
- Medium labels
- Soft muted body text

Typography system:

```txt
Page title: text-5xl / font-semibold / tracking-tight
Section title: text-2xl / font-semibold
Card title: text-lg / font-medium
Body: text-sm or text-base
Muted: text-sm text-muted-foreground
```

Do not use too many font weights.

---

# 10. Styling Rules

Strict UI rules:

- Light theme first
- No dark theme in V1 unless optional
- No heavy gradients
- No overuse of icons
- No colorful random cards
- No overlapping elements
- No cramped layouts
- No fake shadows
- No excessive animation
- No fully round bubble UI everywhere
- Keep cards spacious
- Keep borders clean
- Use consistent padding

Card style:

```tsx
className="rounded-2xl border border-[#d8ded2] bg-white p-6"
```

Primary button:

```tsx
className="rounded-full bg-[#1f3a34] px-6 py-3 text-white hover:bg-[#172c27]"
```

Accent badge:

```tsx
className="rounded-full bg-[#b7ee9b] px-3 py-1 text-[#1f2f2b]"
```

---

# 11. Data Models

## Client

```ts
type Client = {
  id: string;
  name: string;
  brandName: string;
  category?: string;
  logoUrl?: string;
  primaryColor?: string;
  website?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  linkedinUrl?: string;
  youtubeUrl?: string;
  googleBusinessUrl?: string;
  contactPerson?: string;
  whatsapp?: string;
  email?: string;
  packageType?: string;
  monthlyPostQuantity?: number;
  monthlyRetainer?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};
```

## Post

```ts
type Post = {
  id: string;
  clientId: string;
  title: string;
  caption: string;
  hashtags?: string;
  firstComment?: string;
  platforms: Platform[];
  mediaIds: string[];
  postType: PostType;
  status: PostStatus;
  scheduledAt?: string;
  publishedAt?: string;
  campaignId?: string;
  assignedTo?: string;
  internalNotes?: string;
  clientNotes?: string;
  createdAt: string;
  updatedAt: string;
};
```

## Platform

```ts
type Platform =
  | "facebook"
  | "instagram"
  | "tiktok"
  | "linkedin"
  | "youtube"
  | "google_business"
  | "pinterest"
  | "x";
```

## PostStatus

```ts
type PostStatus =
  | "idea"
  | "draft"
  | "designed"
  | "internal_review"
  | "waiting_approval"
  | "approved"
  | "scheduled"
  | "posted"
  | "failed"
  | "rejected"
  | "revision_needed";
```

## MediaAsset

```ts
type MediaAsset = {
  id: string;
  clientId?: string;
  fileName: string;
  fileType: "image" | "video" | "pdf" | "other";
  filePath: string;
  thumbnailPath?: string;
  size: number;
  tags?: string[];
  createdAt: string;
};
```

## Approval

```ts
type Approval = {
  id: string;
  postId: string;
  reviewerName: string;
  reviewerRole: "internal" | "client";
  status: "approved" | "rejected" | "revision_needed" | "comment";
  comment?: string;
  createdAt: string;
};
```

---

# 12. Local Database

Use SQLite.

Recommended packages:

- better-sqlite3
- drizzle-orm or prisma
- electron-store for simple preferences

Tables:

- users
- workspaces
- clients
- posts
- media_assets
- approvals
- campaigns
- platforms
- settings
- activity_logs

V1 should work without cloud.

Add backup feature:

- Export `.dp-poster-backup`
- Import backup
- Auto backup daily
- Manual backup button

---

# 13. Electron Architecture

Recommended structure:

```txt
dp-poster/
  apps/
    desktop/
      electron/
        main.ts
        preload.ts
        ipc/
          clients.ipc.ts
          posts.ipc.ts
          media.ipc.ts
          settings.ipc.ts
        database/
          index.ts
          schema.ts
          migrations/
      src/
        app/
        components/
        features/
        lib/
        hooks/
        pages/
        styles/
  packages/
    shared/
      types/
      utils/
```

Simpler structure is also acceptable:

```txt
src/
  electron/
  renderer/
  components/
  features/
  db/
  lib/
```

Important:

- Keep Electron main process separate from React renderer
- Use preload with secure IPC
- Do not expose Node directly to renderer
- Enable contextIsolation
- Disable nodeIntegration in renderer
- Validate all IPC inputs

---

# 14. IPC API Examples

Create IPC handlers:

```ts
clients:create
clients:list
clients:get
clients:update
clients:delete

posts:create
posts:list
posts:get
posts:update
posts:delete
posts:duplicate

media:upload
media:list
media:delete

settings:get
settings:update

backup:create
backup:restore
```

Renderer should call via:

```ts
window.dpPoster.clients.list()
window.dpPoster.posts.create(data)
window.dpPoster.media.upload(file)
```

---

# 15. Folder Structure for React Features

```txt
src/
  components/
    ui/
    layout/
      app-sidebar.tsx
      topbar.tsx
      app-shell.tsx
    common/
      stat-card.tsx
      empty-state.tsx
      status-badge.tsx
      platform-badge.tsx
  features/
    dashboard/
      dashboard-page.tsx
      dashboard-stats.tsx
    clients/
      clients-page.tsx
      client-form.tsx
      client-card.tsx
      client-detail-page.tsx
    posts/
      posts-page.tsx
      post-composer.tsx
      post-preview.tsx
      post-table.tsx
    calendar/
      calendar-page.tsx
      month-view.tsx
      week-view.tsx
      list-view.tsx
    media/
      media-library-page.tsx
      media-uploader.tsx
    approvals/
      approvals-page.tsx
      approval-timeline.tsx
    reports/
      reports-page.tsx
    settings/
      settings-page.tsx
  lib/
    utils.ts
    constants.ts
    theme.ts
  hooks/
    use-clients.ts
    use-posts.ts
    use-media.ts
```

---

# 16. MVP Version 1 Scope

Build only what is necessary first.

## V1 Must Have

- Electron app opens correctly
- Light Buffer-inspired UI
- Dashboard
- Clients CRUD
- Posts CRUD
- Media upload local
- Calendar/list scheduling
- Status system
- Caption editor
- Hashtag field
- Local SQLite database
- Backup/export
- Copy caption button
- Export monthly CSV
- App settings

## V1 Should Not Have Yet

- Direct social media API posting
- Advanced analytics
- Team collaboration
- Client portal
- Payment system
- Complex permissions
- Overbuilt SaaS billing
- Multi-tenant cloud architecture

---

# 17. V2 Scope

Add:

- Cloud sync
- Login
- Team members
- Client approval links
- WhatsApp approval
- Meta/Facebook/Instagram publishing
- Basic analytics
- PDF reports
- AI captions
- Post templates

---

# 18. V3 Scope

Add:

- TikTok publishing
- LinkedIn publishing
- YouTube Shorts
- Google Business Profile posts
- Pinterest
- Advanced reports
- White-label agency portal
- Subscription billing
- Mobile companion app

---

# 19. Platform Posting Reality

Important note for developers:

Do not fake social media posting.

Every platform requires official API integration, OAuth permissions, app review, tokens, rate limits, and platform rules.

For V1, build the app as a scheduler/planner/exporter.

For V2, add actual publishing through official APIs.

If a post is due and not connected to an API, show:

- Copy caption
- Open platform
- Download media
- Mark as posted

This keeps the app useful even before API approval.

---

# 20. Main User Workflow

## Agency Workflow

1. Create client
2. Add client social links
3. Create monthly content plan
4. Upload post design
5. Write caption
6. Assign platform
7. Set schedule date/time
8. Send for approval
9. Approve internally/client
10. Schedule or manually publish
11. Mark as posted
12. Export monthly report

---

# 21. Dashboard Copy

Use these UI text examples:

```txt
Plan your client content calmly.
Everything scheduled, approved, and ready from one desktop workspace.

Create Post
Add Client
View Calendar

This week
12 posts scheduled

Waiting approval
6 posts need review

Drafts
9 posts in progress

Ready to publish
4 posts approved
```

---

# 22. Pricing Page / Landing Page Inside App

Since the screenshot is Buffer pricing, also create an optional pricing-style screen for future SaaS.

Plans:

## Free

- 1 workspace
- 3 clients
- 30 scheduled posts
- Local database
- Basic calendar

## Studio

- Unlimited clients
- Unlimited posts
- Media library
- Approval workflow
- CSV export
- Backup/restore

## Agency

- Team members
- Client portal
- Cloud sync
- Auto-posting integrations
- PDF reports
- AI captions

Design pricing cards like the Buffer screenshot:

- Big heading
- Toggle monthly/yearly
- Three cards
- Thin black border
- Accent badge on recommended plan
- Rounded full buttons
- Clean bullets

---

# 23. Example React Page Direction

Create a landing/dashboard style page like this:

```tsx
export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#f7f8f3] text-[#1f2f2b]">
      <section className="mx-auto max-w-7xl px-8 py-10">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-[#e7f7dc] px-4 py-1 text-sm font-medium">
              DP Poster
            </p>
            <h1 className="text-5xl font-semibold tracking-tight">
              Plan every client post from one calm workspace.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[#5f6c66]">
              Manage clients, captions, media, approvals, and schedules with an offline-first desktop app.
            </p>
          </div>
          <button className="rounded-full bg-[#1f3a34] px-6 py-3 text-white">
            Create Post
          </button>
        </div>

        <div className="grid grid-cols-4 gap-5">
          <div className="rounded-2xl border border-[#d8ded2] bg-white p-6">
            <p className="text-sm text-[#5f6c66]">This week</p>
            <h3 className="mt-4 text-4xl font-semibold">12</h3>
            <p className="mt-2 text-sm text-[#5f6c66]">posts scheduled</p>
          </div>
        </div>
      </section>
    </main>
  );
}
```

---

# 24. Development Rules for AI/Cursor/Claude

Use this as the main implementation prompt:

```txt
You are building DP Poster, an offline-first Electron + React + TypeScript desktop app for social media planning, client content management, approvals, and scheduling.

Use:
- Electron
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- SQLite local database
- Secure IPC between Electron main and renderer

Design style:
- Inspired by Buffer’s clean pricing page
- Warm off-white background #f7f8f3
- White cards
- Thin borders
- Dark charcoal/green typography #1f2f2b
- Dark green primary buttons #1f3a34
- Soft green accent #b7ee9b
- Minimal icons
- Premium SaaS feel
- Spacious layout
- No clutter
- No overlapping
- No heavy shadows
- No dark theme by default

Build V1 only:
- Dashboard
- Clients CRUD
- Posts CRUD
- Calendar/List scheduling
- Media library with local uploads
- Caption editor
- Hashtag field
- Status badges
- Approval comments
- Settings
- Local SQLite storage
- Backup/export
- CSV monthly export
- Copy caption/media workflow for manual posting

Do not build real social media API posting in V1.
Prepare architecture for V2 integrations, but keep V1 stable and offline-first.

Important engineering rules:
- Do not expose Node APIs directly to renderer.
- Use preload and contextBridge.
- Keep main process and renderer cleanly separated.
- Validate IPC inputs.
- Use reusable components.
- Keep TypeScript strict.
- Avoid large files.
- Avoid duplicate logic.
- Write clean, maintainable code.
- Test every screen.
- Ensure responsive layout inside desktop window.
- No broken alignment.
- No random colors.
- No placeholder mess in final UI.
```

---

# 25. Quality Checklist

Before marking done, verify:

- App launches without errors
- No TypeScript errors
- No console errors
- Dashboard responsive
- Sidebar does not overlap
- Topbar remains clean
- Cards align perfectly
- Forms have proper spacing
- Buttons have consistent sizes
- Calendar cards do not overflow
- Media upload works
- SQLite data persists after app restart
- Backup export works
- Captions copy correctly
- Status filters work
- All modals are readable
- No dark unreadable text
- No fake/unfinished design
- No random UI colors
- No broken routing
- No unnecessary icons
- No massive shadows
- Looks like premium SaaS

---

# 26. Final Build Identity

The app should feel like:

**Buffer + Metricool + Designer Panda agency workflow + offline-first desktop productivity app**

Not just a scheduler.

Final product sentence:

**DP Poster is a clean offline-first desktop app for agencies to plan, approve, schedule, and manage all client social media content from one beautiful workspace.**
