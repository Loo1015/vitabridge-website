---
title: 'Privacy policy'
description: 'How the VitaBridge app, optional cloud service, and website handle data.'
draft_review: false
---

## Local records and permissions

VitaBridge connects devices, handles selected notifications and stores health and workout history on your Android phone. It uses Android and Health Connect permissions after you grant them. Local pairing, dashboards and backups require no cloud account. Revoke permissions in Android or Health Connect settings.

## Optional cloud sync and AI access

The public node is `https://api.vitabridge.org`. Cloud sync is off by default. When you register or sign in and enable sync through the one-click setup, the app can automatically send records from the last 30 days. These include activity, sleep, vitals, weight, exercise and strength summaries. Device models, events, minute-level aggregates and bounded per-workout series can also sync. The complete history stays on your phone. Historical backfill starts at your request. The public node generally keeps live sync data for 30 days and backfill data for seven days.

The app strips fields such as Bluetooth MAC addresses, notification text and unstructured GPS and sensor dumps from health uploads. Free-text workout notes and simplified GPS routes are off by default. If you enable route sharing separately, the app can upload simplified coordinates. It tries to trim 200 metres at each end by default, and you can change whether it trims the endpoints. Simplified routes can still reveal places you visit. Structured exercise data derived from notes can sync even when free-text notes are off.

The service processes email addresses for account registration, recovery and the waitlist. The public node uses an email HMAC for lookup and encrypts recoverable email addresses. An email provider handles recipients when delivering verification codes and related messages. Requests use HTTPS. The public node encrypts health payload fields at rest with server-side AES-256-GCM. Some query indexes and operational metadata are stored separately from encrypted payloads. Sync is not end-to-end encrypted. The server can decrypt payloads to answer queries. Self-hosted operators control their encryption and retention settings.

An AI assistant or other client holding a read-only key can read synced data and may keep its own copy under its service terms. You can revoke keys individually, clear cloud data, or delete your account. See [account and data deletion](/en/legal/data-deletion/).

## Device issue reports

Starting with the second public beta, released on December 8, 2026, you can reproduce an issue, preview the report, and approve upload without a cloud account. Reports can include the device model, firmware, app and Android versions, issue category, structured events and relative timings, your description and an optional email address. The app’s report format excludes raw logs, health records and Bluetooth MAC addresses. Avoid including personal or health information in the description. The server uses the request IP for rate limiting. Reports are used for troubleshooting and expire after 30 days. Reports are independent of cloud accounts.

## Update checks and other network features

- The updater can request public release metadata from the official node and fall back to GitHub. These requests expose IP and connection information, and the client identifier may include your installed version. The selected download host delivers the APK.
- Automatic weather sends the forecast location to Open-Meteo. Android may resolve that location into a place name.
- If you enable HTTPS Webhook, the chosen records or events go to the address you supply. JSONL exports and file backups are written to the folder you select. A cloud folder is managed by its provider.
- Device app stores inherited from Gadgetbridge may contact their respective third-party services.

## Website and contact

Cloudflare serves the pages and download distribution. Browsing and downloading generate the requests needed to establish connections and deliver files. This site loads no third-party fonts or analytics scripts in your browser. If you follow an external link, the destination handles your requests under its own policies. Theme preference is stored in your browser.

Operated by the VitaBridge Open-Source Project (Independent Maintainer Loo1015). Privacy contact: [haonanl409@gmail.com](mailto:haonanl409@gmail.com).
