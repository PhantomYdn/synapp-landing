---
title: Set up the Telegram Mini App
description: Connect your SynApp instance to Telegram, install its menu button and share links to chats and invitations.
---

# Set up the Telegram Mini App

The Mini App opens your existing SynApp instance inside Telegram. Administrators see the console; members see their
own invitations, chats and profile. Your instance must already be reachable over HTTPS.

## Connect the bot

1. Ask your deployment administrator for the public HTTPS address of your SynApp instance.
2. As the bot owner, open **@BotFather**, create a Mini App with `/newapp`, choose your bot and enter that address.
   Keep the short name you chose for the app.
3. In SynApp, open **Settings → Telegram Mini App**. Save the **App URL** and **Mini App short name**.
4. Turn on **Install the menu button** and choose its label. Use **Re-apply menu button in Telegram** if Telegram
   still shows an old button.
5. Open the bot in Telegram and use the new button. Check the status chips and copyable link in Settings.

The App URL enables app buttons in private bot messages. The short name enables shareable Telegram links and the
copy-link controls in SynApp. If the page cannot open inside Telegram, ask your deployment administrator to check
HTTPS and embedding configuration in the [deployment configuration](https://gitlab.com/synapp.us/synapp/-/blob/master/docs/configuration.md#telegram-mini-app).

## Share a specific page

Use **Copy app link** in the dashboard's quick actions, or the link icon on a chat or user page.
Paste the result in Telegram. Administrators open the referenced page; regular members see their own portal.
Invitation messages can open the portal with the relevant invitation highlighted.

In a group, `/manage` (or `/manage@yourbot`) returns a button for that chat. If no short name is configured,
the bot can fall back to a normal app URL. See [bot commands](./user_guide.md#bot-commands) for other entry points.

## Guest validation

The bot owner can enable **Guest Mode** in **@BotFather → Bot Settings**. People can then mention the bot in a chat
where it is not a member: `@yourbot /validate @someone`, or reply to a message with `@yourbot /validate`.
The bot answers that request without gaining access to the chat's history or member list. Enable and configure
[Validation command](./user_guide.md#validation-command) in SynApp first.
