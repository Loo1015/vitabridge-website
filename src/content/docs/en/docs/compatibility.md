---
title: 'Compatibility FAQ'
description: 'Device, Android version, automatic export and scale wake-up limits.'
---

## Which devices and phones work?

VitaBridge uses Gadgetbridge device drivers. Check your exact model on the [device page](/en/devices/) and the [Gadgetbridge device list](https://gadgetbridge.org/gadgets/). Some devices need a pairing key. Android 7.0 (API 24) or later is required. iOS and HarmonyOS NEXT are unsupported.

- Android 7 uses ordinary connections. Companion Device Manager and filtered scale scanning require Android 8 or later.
- On Android 8–11, BLE scans generally require system location to be on. Android 12 and later use the Nearby devices permission.
- On Android 13 and later, sideloaded apps may need **Allow restricted settings** before you can grant notification access.
- Android 14 and later integrate Health Connect on supported phones. On Android 9–13, availability depends on the device and whether Health Connect is installed.

## What works without Health Connect?

Bluetooth sync, alerts, local charts and workouts from your devices still work. The public node can also sync records collected locally by VitaBridge. Health Connect exchange and scheduled incremental JSONL and Webhook sync that use Health Connect require it to be available. Instant weigh-in or wake-up Webhook events can work independently when their triggers are available.

## Why export JSONL to a local folder?

Writing straight to a cloud folder relies on the cloud app’s background DocumentsProvider. Android may suspend it during sleep or with battery restrictions, causing exports to fail. Select a local folder such as Internal storage/VitaBridge, then use a sync tool if you want a copy elsewhere. VitaBridge does not include a direct Google Drive REST integration.

## Can a scale wake the app after an overnight idle period?

On Android 8 or later, supported scales can trigger a background BLE scan. Enable a listening mode and stand on the scale for about 5–10 seconds. On Android 8–11 check the location switch. On Android 12 and later check Nearby devices. Some standard BLE scales support continuous or manual listening and manage their own sleep. Phone battery settings also affect wake-up.

## Why do notifications stop after I clear recent apps?

Your phone may stop the app’s background service. See [keeping devices connected](/en/docs/background/).

## Which languages are available?

VitaBridge’s core interface is available in Simplified Chinese and English. The availability of translations for device-specific screens varies with Gadgetbridge.

Source: [VitaBridge compatibility FAQ](https://github.com/Loo1015/VitaBridge/blob/master/docs/VITABRIDGE_COMPATIBILITY_FAQ.md).
