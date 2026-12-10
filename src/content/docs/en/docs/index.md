---
title: 'Getting started & APK verification'
description: 'Install, unlock Android 13+ sideload settings, pair over Bluetooth, and migrate backups in three steps.'
---

## Three-step onboarding roadmap

1. **Check your model & key requirements**: Search your wearable or smart scale in the on-site [Supported Devices Directory](/en/devices/). Models marked **Direct** pair immediately; models marked **AuthKey** have a one-time setup covered in the [Pairing Key Guide](/en/docs/pairing-key/).
2. **Install the official APK**: Download the signed installer from the [download page](/en/download/). VitaBridge uses the independent package ID `nodomain.freeyourgadget.vitabridge` and **can be installed alongside upstream Gadgetbridge** without conflict.
3. **Pair & choose optional outlets**: Open the **Devices** tab, tap `+`, grant Bluetooth permissions, and pair. Review [keeping devices connected](/en/docs/background/) for reliable notifications and overnight scale wake-up. Whenever you want AI queries or cross-device charts, enable [MCP, REST & programmable dashboard](/en/docs/mcp-rest/)—or preview everything immediately without an account in the [Web Dashboard](/en/dashboard/).

## First-install checklist

- **Greyed-out Notification Access on Android 13 and later**: Android restricts sideloaded APKs by default. Open system **Settings → Apps → VitaBridge → top-right menu (`⋮`) → Allow restricted settings**, then return and enable Notification Access.
- **Stop official vendor apps before pairing**: Mi Fitness, Zepp, or Honor Health running in the background can hold an exclusive Bluetooth link. Force-stop the vendor app first (**do not tap Unpair** inside the vendor app if you extracted an encryption key, or the key will reset).
- **Hands-free morning scale readings**: On Android 8.0 and later with **Wake on weigh-in** enabled, step onto the scale and **stand still for 5–10 seconds** so Android’s hardware-filtered low-power BLE scan window catches the stabilized measurement.
- **One-step migration from Gadgetbridge**: Export a `gadgetbridge_*.zip` backup from upstream Gadgetbridge and import it directly under **Settings → Backup & migration**.
- **Switching from a local debug APK to official Release**: Different signing keys cannot update in place on Android—export a local ZIP backup first, uninstall the debug build, and install the official APK.

## Official Release APK signing certificate (SHA-256)

Alongside the per-release APK file SHA-256 checksum shown on the [download page](/en/download/), you can verify the official signing certificate fingerprint with `apksigner verify --print-certs`:

```text
F8:57:9E:EB:B8:69:68:EB:89:78:67:83:E5:35:67:04:90:9B:FF:AB:DC:E8:5C:56:E3:9D:AC:7D:59:3A:5C:9D
```
