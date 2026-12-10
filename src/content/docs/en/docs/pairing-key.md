---
title: 'Pairing key & first-connection guide'
description: 'In-site guide for Xiaomi, Redmi, Amazfit wearables and Xiaomi S400/S800 smart scale keys.'
---

## Which devices need a pairing key?

Search your exact model first in the on-site [Supported Devices Directory](/en/devices/):

| Device family & brands                                                                              | Key required?        | Expected key format                                                                      |
| --------------------------------------------------------------------------------------------------- | -------------------- | ---------------------------------------------------------------------------------------- |
| Honor bands (incl. 9 / 10), Huawei bands & watches, Garmin, Pebble, Fossil, Casio                   | **Direct pairing**   | No key needed—confirm on the device screen or system Bluetooth prompt                    |
| Mi Smart / Body Composition Scale 1 & 2, QN-Scale, 1byone, OKOK, Yunmai, PICOOC, generic BLE scales | **Direct pairing**   | No key needed—wake the scale display and scan under Devices                              |
| Encrypted Xiaomi / Redmi wearables (Mi Band 8 / 9 / 10, Redmi Watch series) & Amazfit / Zepp OS     | **Requires AuthKey** | 32 hex characters prefixed with `0x` (34 chars total, e.g. `0x1a2b3c...`)                |
| Xiaomi Body Composition Scale S400 / S400 Pro & Scale S800 / S200                                   | **Requires Bindkey** | 32 hex characters (upper or lower case; decrypts passive MiBeacon v5 broadcasts locally) |

## Extract and enter your key in three steps

### Step 1: Pair once in the vendor app

Encrypted models negotiate their key with the vendor’s cloud during initial activation. If your device is brand new or factory-reset, pair it once in Mi Fitness, Zepp, or Mi Home so the device activates and syncs its key to your account.

### Step 2: Retrieve the 32-character hex key

Pick whichever method fits your setup (the key stays valid indefinitely as long as you do not unpair inside the vendor app):

1. **Desktop cloud extractor scripts (no root required)**:
   - **Amazfit / Zepp wearables**: Run the open-source `Huami-token` script with your Zepp credentials to print each wearable’s `AuthKey`.
   - **Xiaomi / Redmi wearables & S400 / S800 scales**: Run `Xiaomi-cloud-tokens-extractor` with your Xiaomi account (selecting the matching region such as `cn` or `de`) and copy the 32-character `TOKEN` / `BLE KEY` listed for your wearable or scale.
2. **Rooted Android local extraction**:
   - Read the 32-character hex key directly from the app databases or logs under `/data/data/com.mi.health/` (Mi Fitness) or `/data/data/com.xiaomi.hm.health/` (Zepp Life).

### Step 3: Force-stop the vendor app (do NOT unpair!) and connect in VitaBridge

1. **Critical rule**: Once you have the key, **never tap “Unpair” or “Factory reset”** inside the vendor app—unpairing rotates or wipes the key immediately. Instead, **Force stop** or **Uninstall** the vendor app (or revoke its Nearby devices permission) so it releases the Bluetooth link.
2. Open VitaBridge → **Devices** → tap **`+`** to scan (on Android 8–11, ensure the system Location toggle is turned on).
3. Select your device to open its authentication settings:
   - **Wearable AuthKey**: Enter `0x` followed by the 32 hex characters (`0x8f3a...`).
   - **S400 / S800 Bindkey**: Paste the 32 hex characters directly.
4. Save and connect. If stale OS bonding blocks the handshake, forget the device once in Android’s system Bluetooth settings and initiate pairing again from VitaBridge.

## Quick pairing troubleshooting

- **Device does not appear during scan**: Usually caused by the official vendor app still holding an active BLE connection in the background, or an older phone nearby auto-reconnecting. Turn off Bluetooth on secondary phones and force-stop the vendor app.
- **Handshake fails or disconnects right away**: Double-check the `0x` prefix on wearable AuthKeys, strip accidental spaces, and confirm the device was not unpaired in the vendor app after extracting the key.
- **Xiaomi Scale S400 shows no persistent connection**: By design, S400 uses zero-drain passive MiBeacon v5 advertisements rather than an active GATT link. Once your 32-char Bindkey is saved, step barefoot onto the scale until its display finishes blinking—VitaBridge decrypts the broadcast automatically.
