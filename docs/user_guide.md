---
title: SynApp User Guide
description: Manage chats, users, invitations, rules, audit logs, sessions and settings in the SynApp console and Telegram Mini App.
---

# SynApp User Guide

SynApp is a web console for managing your Telegram groups and channels from one
place. Instead of opening Telegram and configuring every chat by hand, you add
the SynApp bot to your chats and then manage members, permissions, broadcasts,
descriptions, and automation rules through a single admin interface.

This guide explains, page by page, **what each screen does** and **how to use
every function** on it. For end-to-end, real-world scenarios (e.g. onboarding a
new chat, mass-inviting a team), see the companion document
[Use Cases & Walkthroughs](./use_cases.md).

---

## Table of contents

1. [Core concepts](#core-concepts)
2. [Signing in](#signing-in)
3. [The interface at a glance](#the-interface-at-a-glance)
4. [Page overview](#page-overview)
5. [Chats](#chats)
6. [Chat details](#chat-details)
7. [Users](#users)
8. [User details](#user-details)
9. [Admins](#admins)
10. [Rules](#rules)
11. [Tags](#tags)
12. [Invitations](#invitations)
13. [Tasks](#tasks)
14. [Error logs](#error-logs) and [Audit log](#audit-log)
15. [Settings](#settings)
16. [Working with tables (shared features)](#working-with-tables-shared-features)
17. [The member portal](#the-member-portal)
18. [Using SynApp inside Telegram](#using-synapp-inside-telegram)
19. [Application-wide quick search](#application-wide-quick-search)
20. [API tokens and AI assistants](./integrations.md)

---

## Core concepts

A few ideas appear throughout the app. Understanding them first makes everything
else easier.

- **Chat** — a Telegram group, supergroup, or channel that the SynApp bot has
  been added to. SynApp can only manage chats where the bot is a member (and,
  for most actions, an administrator).
- **User** — a person known to SynApp. Users are discovered automatically when
  they interact with the bot, or can be pre-created by an admin so they are
  linked the moment they join.
- **Tag** — a reusable label you attach to chats and/or users (e.g.
  `Engineering`, `External`, `Blacklisted`). Tags drive organization,
  filtering, and automation.
- **Rule** — an automation: "when this **trigger** happens, perform this
  **action** on the entities carrying these tags." Rules let SynApp work for
  you without manual clicks.
- **Invitation** — a pending request for a user to join one or more chats.
- **Admin** — a SynApp user who is allowed into the admin console. A
  **super admin** has full privileges and is configured at deployment time.

---

## Signing in

There are three ways in:

- **Inside Telegram** — open the bot's menu button, its "Open App" button, or a
  SynApp link shared in a chat. You are signed in automatically with your
  Telegram account; no login screen appears. See
  [Using SynApp inside Telegram](#using-synapp-inside-telegram).
- **Login with Telegram** — in a browser, click the Telegram button on the
  sign-in page and authorize via your Telegram account.
- **Login with SSO** — appears only when single sign-on (SAML) is enabled by
  your administrator. Click it to authenticate through your identity provider
  (e.g. Okta).

What you see after signing in depends on your role:

- **Admins** land on the **Dashboard**, the home page of the admin console.
- **Non-admin users** see only their personal **member portal**: pending
  invitations with one-tap join links, the chats they are already in, and their
  own profile. They do not have access to management screens.

To sign out, use the account menu in the top bar (admin console; inside
Telegram on a phone it sits at the bottom of the sidebar instead), or the
**Log out** button on the invitations page (regular users).

---

### My sessions

Open **My sessions** from your account menu or member portal to inspect your browser sessions.
Revoke a session you no longer use, or revoke other sessions while keeping this one.
Sessions have a fixed lifetime (14 days by default); continued use does not extend it.
Session revocation and changes to administrator rights can take up to 60 seconds to apply across servers.
After expiry or revocation, sign in again. Last-used times are approximate.

---

## The interface at a glance

The admin console has three parts:

- **Sidebar (left)** — the navigation menu, grouped into *Overview* (Dashboard),
  *Manage* (Chats, Users, Admins), *Automation* (Rules, Tags, Tasks,
  Invitations) and *System* (Settings, Error logs).
- **Top bar** — the light/dark theme toggle and the account menu (who you are
  signed in as, log out, copy version, clear table settings).

Users and chats are shown with an avatar: their Telegram profile picture when
SynApp has fetched one, otherwise coloured initials. Pictures arrive in the
background a few at a time after the bot starts (see **Fetch profile pictures
from Telegram** under Settings → General), so a freshly installed instance
shows initials for the first minutes. People who hide their photo from
non-contacts keep their initials. Avatars are round for users and chats alike,
as in Telegram, and clicking one that has a picture opens it at full size, the
way tapping a profile picture does in Telegram.
- **Content area** — the active page. Every page starts with its title, a short
  description and the page's one primary action on the right. List pages are
  tables with a search box, a **Filters** button, and a selection bar that
  appears with bulk actions once rows are ticked.

**On a phone** the same pages adapt: tables become cards, filters open as a
bottom sheet, and a bottom navigation bar (Home, Chats, Users, Search, More)
replaces the sidebar; **More** opens the full menu, and the account menu is
behind the ⋮ button in the top bar. Inside Telegram the app follows Telegram's
own light/dark scheme (so there is no theme toggle) and uses Telegram's back
button; on a phone the top bar is hidden there because Telegram draws its own
header, so who you are signed in as and the account menu move to the bottom of
the **More** menu. On tablets and Telegram Desktop the top bar with the menu
button and account menu stays.

---

## Page overview

| Page | What it's for |
|------|----------------|
| **Dashboard** | Home page: what needs attention (chats without the bot, pending invitations, failed tasks, unresolved errors), recent tasks, and quick actions. |
| **Chats** | Browse and bulk-manage every chat the bot is in: tag them, add/remove members, broadcast messages, export data. |
| **Chat details** | Deep-dive into a single chat: members, tags, internal notes, Telegram description, permissions, messaging. |
| **Users** | Browse and bulk-manage every known user: tag them, add/remove them from chats, message them, create or delete users. |
| **User details** | Full profile of a single user: identity, tags, chat memberships, status. |
| **Admins** | Grant or revoke access to the SynApp admin console. |
| **Rules** | Create automations that react to events and apply actions to tagged entities. |
| **Tags** | Create, edit, and delete the labels used to organize chats and users, and see how widely each is used. |
| **Invitations** | Track, resend, and revoke chat invitations across the system. |
| **Tasks** | Run and monitor long-running background jobs (rescans, presence checks, recalculations). |
| **Audit log** | See who made administrative changes, what they targeted, and when. |
| **Error logs** | Monitor, filter, resolve, and export application errors. |
| **Settings** | Configure the bot, messaging, team-validation command, and SSO/SCIM integrations. |

The sections below describe each page and its functions in detail.

---

## Chats

**Menu:** Chats · **Purpose:** the central table of every chat the bot manages.

The page is a table of chats with a toolbar of bulk actions above it. Select one
or more rows (using the row checkboxes) to enable the actions, which then apply
to **all selected chats at once**.

### When Telegram upgrades a group to a supergroup

SynApp keeps the original chat record when it receives Telegram's migration
notification. Its chat details link, memberships, tags, notes, welcome message,
and privacy settings stay with that record. Repeated notifications and delayed
events for the old group do not create another chat.

If SynApp already discovered the supergroup separately, its related data is
merged into the original record. If both records have different welcome
messages, privacy notice overrides, or custom member tags, SynApp keeps the
original group's value and logs the conflict. If the original value is unset,
SynApp uses the supergroup's value.

Once the migration is saved, SynApp asks Telegram for the bot's administrator
permissions and the supergroup's administrator list. If Telegram returns no
administrators, SynApp keeps the saved list. Scheduled rescans can refresh the
data if the immediate refresh fails.

### Add tags to chats
1. Select the chats you want to label.
2. Click **Add tags**.
3. Pick existing tags, or create a new one on the spot.
4. Confirm. The tags are applied to every selected chat.

### Remove tags from chats
1. Select the chats.
2. Click **Remove tags**.
3. Choose which of the chats' current tags to strip, then click **Remove**.

### Add users to chats
1. Select the target chats.
2. Click the **Add users** action.
3. In the dialog, choose the users to add and confirm. SynApp invites/adds those
   users to every selected chat.

### Remove users from chats
1. Select the chats.
2. Open the **Remove users** action.
3. Select the users to remove and confirm.

### Send a message to chats
1. Select the chats you want to broadcast to.
2. Click **Send message**.
3. Compose your message. You can use the [message editor](message_editor.md) and optionally
   attach an image.
4. (Recommended) Click **Test to myself** to deliver the message to yourself first
   and verify formatting — you'll see a success notification.
5. Click **Send** to broadcast to all selected chats.

### Configure columns
Click the column-configuration control to choose which columns are visible.
Toggle columns on/off to tailor the table to what you care about. Your choice is
remembered.

### Search and filter
Use the search box to filter chats by name, and apply column/tag filters to
narrow the list (for example, show only chats carrying a specific tag). See
[Working with tables](#working-with-tables-shared-features) for the full set of
shared table features.

### Export to CSV
Export the current chat data to a CSV file for reporting or analysis.

### Open a chat
Click a chat row's link to open its [Chat details](#chat-details) page.

---

## Chat details

**Opened from:** clicking a chat on the Chats page.

This page shows everything about a single chat and lets you manage it
individually. It contains an info card, action buttons, and a members table
(the same powerful user table used elsewhere, scoped to this chat).

### Edit chat tags
Use **Edit tags** to add or remove tags for this specific chat.

### Add users to this chat
Click **Add users**, select the people to add, and confirm.

### Remove users from this chat
Select members in the chat's user table, then use the remove action to take them
out of the chat.

### Internal description / notes
Use **Edit description** to maintain an internal note about the chat. This note
is **visible only to SynApp admins** — it is never shown in Telegram. Use it to
record the chat's purpose, owner, or any context your team needs.

### Edit the Telegram description
Use **Edit Telegram description** to change the chat's actual description **in
Telegram**. The change is pushed to Telegram and visible to chat members.

### Welcome message (private)
Under the internal notes, **Welcome message (private)** holds a text the bot
sends to every person who joins the chat. Telegram shows it only to the
newcomer, as a private note inside the group, so the chat itself stays clean.
Telegram Markdown works, `{name}` becomes the member's first name and `{chat}`
the chat name. The bot must be an admin of the chat; leave the text empty to
welcome nobody. The feature can be switched off for all chats in
[Settings](#settings) → Bot Messaging → **Welcome new members privately**.

Below the text, **Data privacy notice for newcomers** decides whether the same
private message also carries the data privacy message and its **Yes** button:
*Follow the global setting* (the default, see
[Settings](#settings) → Bot Messaging → **Send the data privacy notice to
newcomers**), *Always send* or *Never send* for this chat only. After the
newcomer presses **Yes**, the private message turns into a confirmation.

### Send a message to this chat
Click **Send message**, compose (Regular or Rich message + optional image), optionally test-send
to yourself, then send it to the chat.

### Manage members
The members table behaves like the main [Users](#users) table but is limited to
this chat. You can search, filter (e.g. show only **invited** users who haven't
joined yet), tag, message, and remove members from here.

The **Last active** column shows when the bot last saw each member post in this
chat ("yesterday", "3 months ago", or *never seen* when no message has been
observed since the bot joined). It is filled from the messages the bot
collects, so **Collect users from messages** must be on in
[Settings](#general-settings). Sort by it, or use the **Inactive for** filter
(7, 30, 90, 180 days or a year) to find members who have gone quiet before a
clean-up.

The **Telegram tag** column shows the member tag Telegram displays next to the
member's name in this chat, as far as SynApp knows: it is learned from the
messages the bot sees and from the "Check users presence" task, so it reads
"—" until the bot has seen the member. Click the pencil to set an
**override** for this one member, for example `Speaker`, or clear it to fall
back to the label of the member's [tags](#telegram-member-tag). Overrides are
marked with a small person icon. The bot needs the **Manage tags** admin right
in the chat; without it the override is stored but not shown in Telegram, and
the dialog tells you so after saving. The **Bot rights** panel on the chat page
lists the right as "Manage Tags".

### Manage permissions
The **Bot Rights** button displays the administrative privileges granted
to the bot within the current chat context, while the adjacent **Chat Admins**
button opens a dialog that lists all Telegram administrators in the chat along
with their assigned permissions, allowing you to promote or demote admins with
granular control over individual rights such as manage chat, delete messages,
restrict and promote members, change info, invite users, pin messages, manage
video chats, and—for channels and supergroups—manage topics and stories, with
the available options automatically adapting based on the chat type (group,
supergroup, or channel).

## Users

**Menu:** Users · **Purpose:** the central table of every person SynApp knows.

Like the Chats page, this is a table with bulk actions. Select users to act on
them together.

### Add / remove tags
Select users and use **Add tags** / **Remove tags** to label or unlabel them in
bulk — useful for segmenting your audience (e.g. tag everyone in a department).

### Add users to chats
1. Select users.
2. Click **Add to chats**.
3. Choose the destination chats and confirm. The selected users are added to all
   chosen chats.

### Remove users from chats
Select users, click **Remove from chats**, choose the chats to remove them from,
and confirm.

### Send a message to users
Select users, click **Send message**, compose, and send. Each selected user
receives the message directly from the bot.

### Add a user to the system
Create a record for someone who cannot start the bot yet or has not been tracked.

1. Open **Users** → **Add users to system**.
2. In **Paste users**, enter one Telegram profile link or handle per line (with
   or without `@`). Optionally add a comma and email: `@alex, alex@example.com`.
   Numeric Telegram IDs are not supported.
3. Adjust **Input format** if your list uses different separators. Check the
   preview and correct any flagged fields, then click **Add 1 user** or
   **Add N users**.
4. Select the new users in the table, click **Add to chats**, choose their chats,
   and confirm.

When they open the bot and press **Start**, SynApp automatically sends their
assigned chat invitations. They accept the invitations to join.
See the [complete walkthrough](./use_cases.md#_10-preparing-chat-access-before-a-user-starts-the-bot).

### Delete a user from the system
Select a user and click **Delete user**, then confirm. This removes the user
from SynApp **and** from all chats they belonged to. Use with care.

### Configure columns, search, filter, export
Same controls as the Chats page — customize columns, search by name, filter by
tag/status, and export to CSV. See
[Working with tables](#working-with-tables-shared-features).

The **Chats** column shows how many chats each user is in (active members and
members pending removal; pending invitations are not counted) and can be sorted,
so "who is in no chat" and "who is everywhere" are one click away. The column is
specific to this page; a chat's member list does not show it.

### Open a user
Click a user row to open their [User details](#user-details) page.

---

## User details

**Opened from:** clicking a user on the Users page.

A read-at-a-glance profile that consolidates everything about one person:

- Identity — name, surname, Telegram username, and Telegram ID.
- Tags assigned to the user.
- Chats the user belongs to, with the user's status in each and when they were
  **last active** there.
- Current status (e.g. active, invited).

Use this page to understand a single user's footprint across all your chats.

---

## Admins

**Menu:** Admins · **Purpose:** control who can access the SynApp admin console.

### Add an admin
Click **Add admin** and complete the dialog to grant a user admin rights. They
can sign in to the management console; existing sessions pick up changed rights within 60 seconds.

### Revoke an admin ("debunk")
Select an admin and use the revoke/**debunk** action, then confirm. Their admin
access is removed within 60 seconds across application nodes. (The super admin configured at deployment cannot
be removed here.)

---

## Rules

**Menu:** Rules · **Purpose:** automate actions based on conditions, so SynApp
reacts to events 24/7 without manual work.

A rule has three parts:

- **Trigger** — the event that fires the rule (chosen from a predefined list).
- **Action** — what SynApp does when the rule fires (chosen from a predefined
  list), applied to entities carrying the **action tags** you select.
- **Tag-matching condition (AND/OR)** — whether an entity must have **all**
  selected action tags (`AND`) or **any** of them (`OR`) to be affected.

Each rule can be individually **enabled** or **disabled**.

### Create a rule
1. Click **Add rule**.
2. Under **Trigger settings**, choose a trigger.
3. Under **Action settings**, choose an action.
4. Select the **action tags** that determine which chats/users the action
   targets.
5. Choose the **tag-matching condition** (AND/OR).
6. (Optional) Click **View affected entities** to preview exactly which chats
   would be affected before saving.
7. Make sure **Enabled** is on if you want it active, then click **Save**.

### Edit a rule
Open a rule and click **Edit**, adjust the trigger/action/tags/condition, and
save.

### Enable / disable a rule
Toggle a rule's enabled state to pause or resume it **without deleting** it —
ideal for testing or temporarily suspending automation.

### Delete a rule
Select a rule, click **Delete**, and confirm.

### View affected entities
For any rule, preview the list of chats/users it currently affects, so you
always understand its real-world impact before and after changes.

---

## Tags

**Menu:** Tags · **Purpose:** manage the labels that power organization,
filtering, and rules.

The page lists every tag along with **how many entities use it**, so you can see
which labels are active and which are unused.

### Create a tag
Click **Create tag**, enter a name (and description), and confirm.

### Edit a tag
Select a tag, click **Edit tag**, change its name/description, and confirm.

### Telegram member tag
A tag can carry a short **Telegram member tag** (up to 16 characters, no
emoji), for example `Team` or `Support`. Every member who has that tag then
shows the label next to their name inside the Telegram groups SynApp manages,
so other members can tell at a glance who is official. Requirements and rules:

- The bot must be an administrator of the chat with the **Manage tags** right.
  Chats where it lacks the right are simply skipped.
- Telegram only tags regular members. Chat administrators keep their custom
  title instead.
- A member with several labelled tags gets the label of the first tag by name.
- A **per-member override** set on the chat page (see
  [Manage members](#manage-members)) wins over the tag-derived label.
- Labels are pushed in the background whenever tags are assigned or removed,
  when a member joins, when the label of a tag changes and when the bot gains
  the right. Removing the last labelled tag clears the label in Telegram, but
  only if the label was put there by SynApp: a tag typed by a human admin in
  Telegram is left alone as long as SynApp has no label for that member.
- SynApp learns what Telegram currently shows from the messages the bot sees
  and from the "Check users presence" task, and shows it in the **Telegram
  tag** column of the chat member list.
- The whole feature can be switched off with **Show tags as Telegram member
  tags** in [Settings](#settings) → General.

### Delete a tag
Select a tag, click **Delete tag**, and confirm. Removing a tag also removes it
from everything it was attached to (and disables any rules relying solely on it).

> Tip: tags are the glue between manual organization and automation. A clean,
> well-named tag set makes both filtering and [Rules](#rules) far more powerful.

---

## Invitations

**Menu:** Invitations · **Purpose:** a single dashboard for every pending chat
invitation, so no prospective member is lost.

When you add a user to a chat they haven't joined, an invitation is created and
tracked here.

### Resend an invitation
Select a pending invitation and click **Resend** to nudge the user again.

### Revoke an invitation
Select a pending invitation, click **Revoke**, and confirm. The invite is
cancelled and no longer valid.

> **For non-admin users:** regular users see their own invitations on their
> personal member portal after login, where they accept invites to join chats.
> If a user is already in a chat but still sees an invite, they should click
> "Yes" under the bot's data-collection message in the chat. The portal also
> lists the chats they are already in and lets them edit their own name and
> email when the administrator allows it (see [The member portal](#the-member-portal)).

When the bot sends an invitation, the message carries a green **Join Chat**
button, a blue **Refresh Link** button and, when the administrator has
configured the Telegram app (see
[Using SynApp inside Telegram](#using-synapp-inside-telegram)), an
**Open in SynApp** button that opens the invitations page right inside Telegram
with that invitation highlighted. Invite links are single-use and stop working
after half a minute; the message says when ("expires in 30 seconds", counting
down in your own language), and **Refresh Link** fetches a fresh one. An
invitation that was revoked keeps a greyed-out "Invitation withdrawn" button.

---

## Tasks

**Menu:** Tasks · **Purpose:** run and monitor long-running background jobs that
keep SynApp's data in sync with Telegram.

The page shows a table of tasks with their status (e.g. pending, in progress,
completed, failed). You can start new jobs from the toolbar; most jobs run in
the background, so you can safely navigate away and check back later. Click a
task to open its detail page.

Available jobs:

- **Recalculate members** — recomputes chat membership data across the system.
- **Rescan chats data** — re-reads chat information from Telegram to refresh
  what SynApp stores.
- **Rescan chat admins** — refreshes the list of administrators for chats.
- **Check users presence** — a guided wizard that verifies whether selected
  users are actually present in selected chats. Choose users (or all users),
  choose chats (or all chats), and run the check; progress is reported and you
  can close the dialog while it runs.
- **Reapply system tags** — re-applies default/system tags according to current
  rules and configuration.
- **Rescan users data** — re-reads user information from Telegram.

Use these when you suspect SynApp's view has drifted from Telegram (e.g. after
bulk changes made directly in Telegram).

---

If a chat changes while a chat-data or administrator rescan is collecting data,
SynApp skips the outdated result and identifies the chat in the task's execution
logs. The task shows a failure count, while results for unaffected chats are
saved. Run the rescan again to refresh the changed chat.


## Audit log

Open **Audit log** in the administrator menu to see when an action occurred (in local time), who performed it, what it targeted, and its result. The actor column shows the current name and Telegram username when available, with the SynApp user ID as a fallback after account deletion.

Search by actor ID, name or username, or open **Filters** for searchable recorded actions (or manually entered historical text), target text, result and a time range. Text searches ignore case; actor IDs match exactly. Choose dates and times in the local-time calendar controls. Invalid or reversed ranges show a specific error without replacing the loaded results. **From** includes that instant; **Until** excludes it. Use **Clear all** to reset filters. Applying filters or sorting starts at the first page. Sorting refreshes rows without hiding the current results; if it fails, the previous results remain visible with an error.

Use the page controls and page-size selector to browse server-filtered results and totals. By default, newest actions appear first. Column sort buttons change server ordering; on phones, use the sort selector above the cards. **Columns** saves visibility and order in this browser. Filters, ordering and pagination are restored from the URL. **Refresh** reloads the current page; after a failed request, check the filters and try Refresh.

Column sorting cycles **default → ascending → descending → default**; default means newest first. On mobile choose **Default (newest first)** to clear sorting. Filters stay active when sorting changes.

On desktop, **Export CSV** downloads only the currently loaded page, in its current order, using visible columns in their configured order. It is not an export of the full history. Actor IDs, target entity types with internal database IDs (for example User 1101), and readable result labels are included. These target IDs identify users even when names or usernames change. CSV retains every original target, task type and historical context regardless of expansion state. Timestamp exports retain the original precision and offset; the local display uses a date such as 16 May 2014 and hours:minutes. Hover or focus to inspect the full timestamp and timezone; press to copy its original value.

Existing actors link to their user page. User, Chat and Task targets open the corresponding record when available;
Rule and Tag targets show a read-only preview of the current object. Deleted or unrecognized historical targets remain
readable text. Previews describe the object now, not its configuration at the time of the action.

Bulk targets are collapsed when there are more than three references. Expand a row or use **Expand all** / **Collapse all**
for the loaded page. Opening a task provides **Back to audit log**, preserving filters, sort order, page and scroll position.

The log is read-only and omits private notes, message text and setting values. **Queued** records acceptance for later
processing, not final delivery. Where a task is linked, the result shows its current status; use **Refresh** to update it.
**Reported errors** may include successful targets. Check the target records before retrying an uncertain operation.
Audit history starts when audit recording was installed; it does not reconstruct earlier activity, every read, or actions
performed directly in Telegram. The log offers no automatic undo.

## Error logs

**Menu:** Error Logs · **Purpose:** monitor and manage problems the application
has recorded.

The page shows error statistics, a filterable table of errors, and tools to act
on them.

- **Filter & search** — narrow errors by time range and other criteria.
- **View details** — click an error to open its detail page.
- **Resolve** — mark individual or selected errors as resolved.
- **Import / export** — import errors, export all or only selected errors for
  sharing or analysis.
- **Delete resolved** — clean up by deleting all resolved errors (irreversible).

---

## Settings

**Menu:** Settings · **Purpose:** configure SynApp's behavior and integrations.
Most settings save individually; some sections save as a group with a **Save**
button.

The page is split into collapsible sections. Click a section's title to open or
close it; a one-line summary stays visible while it is closed, and **Expand
all** / **Collapse all** at the top act on every section. Which sections are
open is remembered in your browser; everything starts collapsed.

### General settings
- **Bot username** — the bot's Telegram username with a copy-to-clipboard
  control, so you can share it when adding the bot to chats.
- **Collect users from messages** — when on, SynApp discovers users from
  messages sent in groups/channels.
- **Fetch profile pictures from Telegram** — when on (default), SynApp copies
  the small profile picture of every user and chat from Telegram in the
  background and shows it in avatars; pictures are refreshed weekly. Switch it
  off to show initials only; stored pictures are then removed.
- **Show tags as Telegram member tags** — when on (default), members whose tag
  has a [Telegram member tag](#telegram-member-tag) show that label next to
  their name in groups where the bot has the **Manage tags** admin right.
- **Default page size** — the number of rows shown per page in tables (1–100).
- **Bot description** — the description shown in the chat dialog with the bot.
  You can edit it here or pull the current value from Telegram.
- **Bot about** — the text shown on the bot's profile. Editable here or
  synced from Telegram.

### Telegram Mini App
Lets members and admins open SynApp inside Telegram (see
[Using SynApp inside Telegram](#using-synapp-inside-telegram)). Status chips at
the top show what is active.
- **App URL** — the public address of this SynApp. Needed for the menu button
  and for the "Open in SynApp" buttons on bot messages.
- **Mini App short name** — the short name you chose in @BotFather `/newapp`.
  Enables shareable links into the app and the `/manage` command. The
  resulting link is shown next to the status chips with a copy button.
- **Install the menu button** — when on, the bot installs a button next to the
  message box in every chat with it that opens SynApp. Saving applies it in
  Telegram right away; turning it off restores Telegram's default button.
- **Menu button label** — the text on that button.
- **Re-apply menu button in Telegram** — resends the current choice, useful
  after changing the URL or if Telegram shows a stale button.

### Member portal
- **Members can edit their profile** — when on, non-admin members can change
  their first name, last name and email on their own portal page. Accounts
  provisioned through SCIM stay read-only regardless, and the internal note is
  never visible to members.

### Admin alerts
The bot can tell administrators about problems instead of waiting for someone
to open [Error logs](#error-logs). Recipients must have started a chat with the
bot (sent `/start`) so that it is allowed to message them.
- **Send alerts** — master switch. Failed [tasks](#tasks) always alert. In
  webhook mode the bot also checks the webhook every few minutes and reports
  when Telegram stops delivering updates, and again when it recovers.
- **Alert every administrator** — send to all admins with a Telegram id, not
  only the super admin.
- **Also alert on new errors** — one message per new entry in Error logs;
  repeats of the same error are grouped and stay silent. Can be chatty on a busy
  installation, so it is off by default.

Each alert carries an **Open in SynApp** button that lands on the task, the
error or the dashboard when the Mini App is configured.

### Bot messaging
- **Data privacy message** — the message the bot sends to a chat when it is
  added and promoted to admin.
- **Pin data privacy message** — when on, that message is pinned in the chat.
- **Answer group commands privately** — when on (default), replies to
  `/manage` and `/validate` in groups are visible only to the person who sent
  the command, and the command itself is hidden from the group. Needs a recent
  Telegram app; switch off for visible replies.
- **Welcome new members privately** — when on (default), a chat's welcome
  message (see [Chat details](#chat-details)) is sent to each newcomer so that
  only they see it. The bot must be an admin of the chat.
- **Send the data privacy notice to newcomers** — when on (default), each new
  member privately receives the data privacy message with its **Yes** button,
  in the same private message as the welcome text. Every chat page can override
  this for that chat (*Always send* / *Never send*).

### Validation command
Configure the `/validate` bot command. One **Save** button covers both halves.

*Team members:*
- **Enable** the command on/off.
- **Team validation tags** — users carrying any of these tags are recognized as
  team members during `/validate`.
- Options to **include tag names** and **tag descriptions** in the response.

*Blacklisted users:*
- **Blacklisted user tags** — users carrying any of these tags are flagged as
  blacklisted during `/validate`.
- Options to **include blacklisted tag names** and **descriptions** in the
  response.

### SSO and provisioning
One section for your identity provider, saved with a single **Save** button.

*SAML (single sign-on):* load settings from the database, toggle **SSO
enabled**, set the SP entity ID and assertion-consumer-service URL, and either
**auto-configure** from a metadata URL or enter the IdP entity ID, sign-on URL,
and X.509 certificate manually.

*SCIM (user provisioning):* enable SCIM provisioning and set the **SCIM auth
token** used by your identity provider to provision users automatically.

---

### API access

Integration tokens let scripts and bearer-compatible clients call SynApp without a login or renewal flow.

- **Create token:** enter a name, select permissions (`read`, `manage`, `messages`, `automation`, `diagnostics`)
  and optionally an expiry date. The configured default is 90 days and maximum 365 days. Copy the secret now;
  it is never shown again. Keep it in your integration's secret storage and send it as a bearer credential.
- **Replace:** creates a new secret and revokes the old one. Update your integration configuration with the new value.
- **Revoke:** stops access across all servers within 60 seconds. Already-authorized requests may finish.
- Lists are paginated and distinguish active, revoked, expired and owner-disabled credentials. Last use is approximate.
  Regular administrators see their own; the super administrator can inspect and revoke everyone's integration tokens.
- Integration tokens cannot manage credentials, login identities, administrators or settings. Permissions do not imply
  one another: a script that both reads and changes ordinary records needs `read` and `manage`.
- **Requests per minute per token** retains the configured rate limit (default 600); excess requests return 429.
- Audit entries identify the owner and integration credential. Restarting SynApp does not invalidate tokens.

### My sessions

Open **My sessions** from the account menu or the member portal header. Review browser/device label, created and expiry dates, approximate last
use and the **This session** marker. Sign out one browser or **Sign out other sessions** while keeping your current
browser. Signing out your current session takes you to login. Remote revocation takes at most 60 seconds.
Browser sessions expire after 14 days by default; administrators can configure the lifetime.

My sessions opens in a popup so you can manage signed-in browsers without leaving your current page. In Integration tokens, Delete removes a revoked token permanently; Clear revoked removes all revoked integration tokens you can manage. Audit history is retained. New tokens include a link to the documentation.

## Working with tables (shared features)

The Chats, Users, and chat-member tables share the same powerful behavior:

- **Row selection** — tick individual rows, or select the whole page, to enable
  the toolbar's bulk actions. Actions apply to every selected row.
- **Search** — type in the search box to filter by name in real time.
- **Filters** — filter by tag, status, and other columns to narrow large lists;
  filters can be reflected in the URL so a filtered view can be shared or
  bookmarked.
- **Column configuration** — show/hide columns to focus on what matters; your
  layout is remembered.
- **Pagination** — large datasets are paged; the default page size is set in
  [Settings](#settings).
- **Export to CSV** — export the current data for reporting.

Mastering these once means you already know how to operate every table-driven
page in SynApp.

---

## The member portal

What a non-admin member sees after signing in, in a browser or inside Telegram.
It has three parts:

- **Your invitations** — chats the member was invited to, each with a **Join
  chat** button that fetches a fresh one-time invite link. A link from the bot
  ("Open in SynApp" on an invitation message) highlights that invitation, and
  inside Telegram the bottom button joins it.
- **Your chats** — the chats the member is already in that SynApp looks after,
  with the chat type, member count and when they last posted there. Private
  supergroups and channels have an **Open** button that jumps to the chat in
  Telegram.
- **Your profile** — the member's Telegram username, first name, last name and
  email as administrators see them. Names and email are editable when
  **Members can edit their profile** is on in [Settings](#member-portal);
  accounts provisioned through SCIM are read-only and say so. Admin-only data
  such as the internal note is never shown here.

---

## Using SynApp inside Telegram

SynApp runs as a **Telegram Mini App**: the same interface opens inside the
Telegram client, on a phone or on desktop, with automatic sign-in. Your
administrator turns this on under [Settings → Telegram Mini App](#telegram-mini-app)
(the short name needs a one-time step in @BotFather, see
[Mini App setup](./mini_app.md)).

### Ways to open it

- **Menu button** — the app button next to the message box in your chat with
  the bot.
- **"Open App"** on the bot's profile, when the administrator has set SynApp as
  the bot's main app.
- **Links** of the form `https://t.me/<bot>/<app>` shared in any chat. A link
  can point at a specific place, for example a chat page or your invitations
  (see below).
- **Buttons on bot messages** — invitations and the `/start` reply include an
  **Open in SynApp** button.

Admins get the full console in its phone layout; regular users get the member
portal. Inside Telegram the portal's primary action, joining the invitation you
were sent to, sits on Telegram's own bottom button.

### Bot commands

| Command | Where | What it does |
|---|---|---|
| `/start` | Private chat with the bot | Registers you with SynApp and shows the action buttons (get invitations, open SynApp). |
| `/get_invitations` | Private chat | Lists the chats you have been invited to, with join links. |
| `/help` | Private chat | Lists the available commands. |
| `/manage` | In a group or channel | The bot replies with an **Open in SynApp** button that opens that chat's page in the console. Handy for admins who are already in the chat. |
| `/validate` | Private chat, group, or any chat as a guest | Checks whether a user is an official team member or blacklisted, based on tags. Must be enabled in [Settings](#settings). |

In groups, address the command to the bot if several bots are present, e.g.
`/manage@yourbot`.

`/validate` also works in chats the bot is **not** a member of, once *Guest
Mode* is switched on for the bot in @BotFather (Bot Settings → Guest Mode):
mention the bot with the command, e.g. `@yourbot /validate @someone`, or reply
to a message with `@yourbot /validate`. The bot answers once in that chat and
sees nothing else there. Other commands are not available as a guest.

When a group's ownership changes hands, or the owner leaves, SynApp updates the
chat's administrator list right away; the daily **Rescan chat admins** task is
no longer needed for that.

By default, `/manage` and `/validate` in a group are answered **privately**:
only the person who sent the command sees the reply, and Telegram hides the
command itself from the rest of the group. Nothing is left behind in the chat
history. This needs a recent Telegram app; members on very old clients may not
see the private reply at all. Switch **Answer group commands privately** off in
[Settings](#settings) → Bot Messaging to go back to visible replies.

### Sharing links to specific places

The admin console can copy Telegram links that open SynApp at a given place:

- **Dashboard → Quick actions → Copy app link** — opens the dashboard.
- **Chat details → link icon** (next to the page actions) — opens that chat.
- **User details → link icon** — opens that user.

Paste the link in any Telegram chat; recipients who are admins land on that
page, regular users land on their invitations. The same links also work in a
normal browser. These actions appear only when the administrator has configured
the Mini App short name on the server.

---

For complete, scenario-based walkthroughs that combine these features, continue
to [Use Cases & Walkthroughs](./use_cases.md).

## Application-wide quick search

For matching rules and misspelled queries, see [Search and filters](./search.md).

Use the compact search field on the dashboard, the magnifying glass in the top bar, or **Ctrl+K / Cmd+K** from any admin page. On phones, including the Telegram Mini App where the top bar is hidden, use **Search** in the bottom navigation. Tasks remain available through **More**.

Search opens a modal overlay with its input focused. The current page, its filters and dashboard cards stay in place underneath. Merely tabbing to the dashboard search field does not open it. Close search or press Escape to return focus to its entry point.

Search covers chats, users, pending invitations and tags. It reuses existing global matching for chats, users and invitations; tags match their name and description with typo tolerance. Each group initially shows five matches. **Show more** loads another page, and **View all** opens the entity page with the same global filter. User/chat results open their details; invitation results narrow the invitation list by recipient/chat; tag results open the selected tag's results page. Selecting a result does not send invitations or edit data.

Use **Configure** to enable or disable entity types. All four start enabled, and choices are remembered for the signed-in administrator in this browser. The enabled-type count remains visible. An empty query makes no search requests, and disabled types make no new requests. Tags reuse the shared cache across queries and result pages.

**Up/Down** moves between result links, **Enter** opens the focused link (or the first result from the input), and **Tab** moves through all modal controls. Escape closes Configure first if it is open, then closes search. Results load independently and a failed group offers Retry.

Following a result or View all closes the overlay. Browser Back returns to the originating page and reopens the search, retaining completed results and expanded pages while the app shell remains mounted. Closing and reopening search also retains its query. This temporary state is not persisted across reloads; the entity-page filters remain encoded in their destination URLs.
