---
title: 'Compatibility & sleep coverage FAQ'
description: 'Android version matrix, No-GMS support, smart scale overnight wake-up, local JSONL exports, and per-brand sleep/nap coverage.'
---

## Android version & OS matrix

VitaBridge runs on Android 7.0 (API 24) and later (Android 14+ recommended). Browse all 670 supported models directly in the [Supported Devices Directory](/en/devices/). iOS and HarmonyOS 5 / NEXT are unsupported.

| OS version                        | Permissions & runtime behavior                                                                                                                                                                                          |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Android 14 – 15 (API 34–35)**   | Health Connect is built into system settings; persistent BLE, Companion Device Association, hardware-filtered scale wake-up, and all data outlets work natively.                                                        |
| **Android 13 (API 33)**           | Introduces `POST_NOTIFICATIONS` and sideload **Restricted settings**; allow restricted settings from the system App Info menu (`⋮`) before enabling Notification Access.                                                |
| **Android 12 (API 31–32)**        | Introduces dedicated **Nearby devices** (`BLUETOOTH_SCAN` / `BLUETOOTH_CONNECT`) permissions without location coupling; combine unrestricted battery with Companion Device Association.                                 |
| **Android 8.0 – 11 (API 26–30)**  | Supports hardware-filtered BLE background wake and Companion Device Association; Android requires the **system Location toggle** to stay on for background BLE scans.                                                   |
| **Android 7.0 – 7.1 (API 24–25)** | Minimum supported OS; wearable sync and local charts work, without Android 8+ hardware-filtered overnight scale wake or Companion Device Manager.                                                                       |
| **HarmonyOS 2 / 3 / 4.x**         | Direct Bluetooth sync, alerts, local charts, remote MCP / REST cloud sync, and instant weigh-in/wake-up events work; scheduled HC-driven JSONL/Webhook sync is unavailable on China ROMs lacking native Health Connect. |

## What works without Google Play or Health Connect?

Phones without Google Play Services (No-GMS China ROMs, GrapheneOS, or AOSP builds without Health Connect) run core VitaBridge features cleanly without crashes:

- **Fully available**: Direct BLE wearable & scale sync, notification and weather forwarding, Today paper-card dashboard, local history charts, offline GPX/FIT route import, local ZIP backups, **remote MCP / REST / Web Dashboard cloud sync**, and instant weigh-in or wake-up Webhook triggers.
- **Requires Health Connect**: Two-way exchange with external apps like Open Gym, plus scheduled incremental JSONL and scheduled incremental Webhook sync driven by Health Connect change tokens.

## Overnight hands-free smart scale wake-up

On Android 8.0 and later, VitaBridge registers **hardware-filtered BLE `PendingIntent` scans** alongside screen-unlock self-checks. Even when your phone enters deep overnight Doze, stepping onto a supported scale and **standing still for 5–10 seconds** lets the Bluetooth controller wake VitaBridge to capture the measurement.

| Scale family                                                                  | Wake-up & power modes                                                           | Body fat & tape calibration                                                         |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Mi Body Composition Scale 1 / 2, QN-Scale, 1byone                             | Always-on wake, scheduled windows, manual wake, and auto-sleep after N seconds  | Impedance body fat (Mi Body Comp 1/2 & 1byone support local waist-tape calibration) |
| Xiaomi Body Composition Scale S400 / S400 Pro (Experimental)                  | Passive MiBeacon v5 decryption using 32-char Bindkey with zero connection drain | Dual-frequency impedance + local waist-tape calibration                             |
| Xiaomi Scale S800 / S200 (Experimental)                                       | Passive MiBeacon v5 broadcast capture using 32-char Bindkey                     | Weight only                                                                         |
| OKOK Chipsea / Yunmai (SE · Mini · Scale 3) / PICOOC Mini Lite (Experimental) | Background listening captures stabilized readings                               | Impedance body fat + local waist-tape calibration                                   |
| Generic BLE Weight Scale (GATT `0x181D`)                                      | Continuous or manual listening; scale powers off on its own timer               | Standard GATT weight                                                                |

## Sleep stages & daytime nap coverage by brand

VitaBridge assigns each sleep session to your configured sleep window by end time: the longest regular session becomes **Main Sleep**, while additional daytime/night segments and explicitly flagged naps appear under **Naps** (with overlap deduplication when Health Connect sleep reading is enabled):

| Brand or protocol family                                       | Sleep session provider                    | Sleep stages & nap behavior                                                                                                                                                                                                                                                         |
| -------------------------------------------------------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Huawei / Honor** (incl. Honor Band 9 / 10, Huawei Band 8–11) | `HuaweiSleepSessionProvider`              | Deep, light, REM, and awake stages plus TruSleep nap detection (stage 5 preserved as explicit nap); Honor Band 10 verified on hardware for sleep, auto-SpO2, and auto-stress sync; newer HiChain PAKE watches (Honor Watch 5 / 5 Pro / 6) are marked experimental in the directory. |
| **Huami / Amazfit / Zepp OS** & Huami-protocol Mi Bands        | `HuamiSleepSessionProvider`               | Native sleep sessions have no artificial minimum-duration cutoff; non-overlapping naps and main sleep both render (legacy Amazfit Bip experimental estimator keeps a 150-min floor).                                                                                                |
| **Xiaomi / Redmi native protocol** (Mi Band 8–11, Redmi Watch) | `XiaomiSleepSessionProvider`              | Parses firmware-reported sleep timestamps and stages directly with no minimum-duration filter, preserving reported naps.                                                                                                                                                            |
| **Garmin**                                                     | `GarminSleepSessionProvider`              | Parses FIT sleep stages and maps dedicated `GarminNapSample` records directly into naps.                                                                                                                                                                                            |
| **CMF by Nothing / GloryFit / COLMI Ring**                     | Dedicated session providers               | Complete short sessions and deep/light/REM stage timelines render whenever end timestamps are present.                                                                                                                                                                              |
| **Withings (Steel HR / ScanWatch), Pebble & Fossil**           | Sample reconstruction / default segmenter | Reconstructs sessions from activity samples, retaining segments strictly longer than 5 minutes to filter motion noise.                                                                                                                                                              |

## Why export daily JSONL to a local folder instead of directly to Google Drive?

Selecting a cloud folder directly in Android’s Storage Access Framework (SAF) relies on the cloud app’s background `DocumentsProvider` staying alive; during screen-off Doze or OEM battery freezing, Android blocks waking the provider and exports fail.

Choose a local folder such as `Internal storage/VitaBridge` so `YYYY-MM-DD.jsonl` writes reliably every day, then sync that folder to Obsidian or cloud storage with **Syncthing, FolderSync, or Autosync**. For notification drops after clearing recent apps, follow [keeping devices connected](/en/docs/background/).
