---
title: 'MCP, REST, programmable dashboard & self-hosting'
description: 'Connect AI assistants with scoped keys, control your Web Dashboard via REST, verify Webhooks, or self-host with Docker.'
---

## Choosing between Pull, Programmable Dashboard & Push

| Pattern                        | Channel                                               | Best for                                                                                                        | Setup requirement                                                                                     |
| ------------------------------ | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **Pull on demand (Primary)**   | Remote MCP (`/mcp`) / Read-only REST (`/v1/health/*`) | Asking Claude Code, Cursor, OpenClaw, or Hermes about sleep, body fat, workouts, and multi-week trends          | **Zero infra**: enable sync in the app and paste one setup prompt or MCP JSON                         |
| **Programmable Web Dashboard** | `/en/dashboard/` + `/v1/dashboard/*`                  | Viewing charts in your browser, managing API keys, or letting an AI agent pin daily recovery briefs and targets | **Direct browser-to-API**: static frontend connects directly to the API over HTTPS + CORS             |
| **Push events (Advanced)**     | HTTPS Webhook or `/v1/health/events` cursor polling   | Triggering automated morning briefs immediately on weigh-in or wake-up                                          | Direct Webhook needs a public HTTPS endpoint or Tailscale; otherwise poll `events` with `next_cursor` |

## Issue and scope your API keys

1. In VitaBridge, open **Settings → Export & push → One-click AI setup**, sign in to `https://api.vitabridge.org`, and enable sync (uploads a rolling 30-day hot cache; trigger 90-day / 1-year / full backfills anytime).
2. Tap **Copy setup prompt** to paste into your assistant, or open the on-site **[Web Dashboard & API Console](/en/dashboard/)** to create up to 10 labeled `vb_mcp_xxx` keys per account and revoke individual keys anytime.
3. **Optional dashboard control scope (`can_write_dashboard`)**: Every `vb_mcp_xxx` key is **permanently read-only for health records** (your phone’s local database remains the sole source of truth). Enabling `can_write_dashboard` on a specific key lets that AI agent call `/v1/dashboard/pins` and `/v1/dashboard/state` to pin insight cards or update dashboard focus metrics.

## Endpoints & ready-to-copy snippets

- Remote MCP (stateless Streamable HTTP): `https://api.vitabridge.org/mcp`
- Read-only Health REST base URL: `https://api.vitabridge.org/v1/health`
- Programmable Dashboard base URL: `https://api.vitabridge.org/v1/dashboard`
- Live self-describing server guide: [Live REST guide, parameters and examples](https://api.vitabridge.org/v1/health/guide)

### Try without installing: Public Read-Only Demo Key

Want to test all 9 MCP tools in Claude, Cursor, OpenClaw, or Hermes before installing the Android app? Open the [live server guide](https://api.vitabridge.org/v1/health/guide) (or `?format=json`) to copy the public node’s read-only `vb_mcp_demo_*` key and ready-to-paste MCP client snippet:

- **Isolated & zero-PII**: Demo requests hit a dedicated daily-refreshed in-memory synthetic dataset (sleep stages, smart-scale body composition, workouts, and intraday series) with zero access to real user accounts, protected by separate per-IP and global rate limits.
- **Strictly read-only**: Every ingest, account, and dashboard write endpoint returns `403`. When ready to connect your own wearable or scale, grab the APK on the [Download page](/en/download/) or on [GitHub](https://github.com/Loo1015/VitaBridge).

### MCP client JSON (`claude_desktop_config.json` / Cursor / Claude Code)

```json
{
  "mcpServers": {
    "vitabridge": {
      "type": "http",
      "url": "https://api.vitabridge.org/mcp",
      "headers": {
        "Authorization": "Bearer vb_mcp_replace_with_your_key"
      }
    }
  }
}
```

### Quick REST check & AI Agent dashboard pin example

```bash
# 1. Fetch a 7-day rolling health overview
curl -sS -H "Authorization: Bearer $VITABRIDGE_MCP_TOKEN" \
  "https://api.vitabridge.org/v1/health/overview?days=7"

# 2. Upsert an idempotent morning recovery card on the Web Dashboard (requires can_write_dashboard=true)
curl -sS -X POST "https://api.vitabridge.org/v1/dashboard/pins" \
  -H "Authorization: Bearer $VITABRIDGE_MCP_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "morning-brief",
    "title": "HRV 64 ms · Ready for Push Day",
    "body": "7h15m main sleep (1h42m deep); resting HR is 2 bpm below your 7-day baseline.",
    "tone": "good",
    "metric": "hrv",
    "value_label": "64 ms",
    "source_label": "Hermes Agent",
    "ttl_hours": 18
  }'
```

## All 9 read-only health endpoints (REST & MCP parity)

With `granularity=auto`, spans downsample automatically: `1–90d → day`, `91–365d → week`, `>365d → month`. Always inspect `meta.truncated`, `meta.available_from`, and `meta.hint`.

| REST path                                     | MCP tool               | Key parameters & returned fields                                                                                                                      |
| --------------------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /v1/health/overview`                     | `get_health_overview`  | `days=7`, `start_date`, `end_date`, `granularity` — steps, kcal, resting/avg HR, HRV, SpO2, stress, main sleep, latest weight/fat, workout totals     |
| `GET /v1/health/sleep`                        | `get_sleep_analysis`   | `days=14`, `include_naps=true`, `include_stages=false` — deep/light/REM/awake minutes, awake count, sleep HR, naps, optional per-night stage timeline |
| `GET /v1/health/body-composition`             | `get_body_composition` | `days=30`, `start_date`, `end_date` — weight, BMI, calibrated/stabilized body fat %, lean mass, muscle mass, BMR, period deltas                       |
| `GET /v1/health/workouts`                     | `get_workouts`         | `days=14`, `category`, `limit=50` — duration, kcal, Z1–Z5 HR zones, coordinate-free `km_splits`, Open Gym strength sets                               |
| `GET /v1/health/workouts/{record_key}/series` | `get_workout_series`   | `max_points=360` (up to `3600`) — high-frequency `t_sec`, `hr`, `pace_sec_per_km`, `altitude_m`, `cadence_spm` within the 30-day hot cache            |
| `GET /v1/health/intraday`                     | `get_intraday_series`  | `date=YYYY-MM-DD`, `metric=hr\|steps\|stress\|spo2`, `resolution=1h\|15m\|5m\|1m` — bucketed stats or 1m compact `[minute_offset, value]` pairs       |
| `GET /v1/health/vitals`                       | `get_vitals`           | `metric` (required: 17 metrics incl. `resting_hr`, `hrv`, `spo2`, `stress`, `blood_pressure`, `vo2_max`), `days=30` — single-metric trend             |
| `GET /v1/health/events`                       | `get_recent_events`    | `cursor`, `types=scale_weighed,morning_wakeup`, `limit=20` — live event stream (24h cap without cursor; persist `next_cursor`)                        |
| `GET /v1/health/devices`                      | `get_devices_status`   | `(none)` — paired wearable & scale battery %, connection state, and truncated address hash (raw Bluetooth MACs are never stored)                      |

## Programmable dashboard endpoints (`/v1/dashboard/*`)

| Method & path                                    | Required scope                            | Purpose                                                                                                                                             |
| ------------------------------------------------ | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /v1/dashboard/snapshot`                     | Account JWT or any `vb_mcp_*`             | Single-roundtrip payload combining account quota, dashboard state, pins, overview, sleep, body composition, workouts, intraday, devices, and events |
| `GET /v1/dashboard/intraday`                     | Account JWT or any `vb_mcp_*`             | Lightweight single-day intraday curve query (`date`, `metric`, `resolution`) without reloading the full snapshot                                    |
| `GET /v1/dashboard/workouts/{record_key}/series` | Account JWT or any `vb_mcp_*`             | Lightweight high-frequency HR/pace/altitude curve query for a single workout (works with both account JWT and `vb_mcp_*`)                           |
| `GET /v1/dashboard/state`                        | Account JWT or any `vb_mcp_*`             | Read current dashboard title, default window, focus metric, widget visibility/order, targets, and active pins                                       |
| `PATCH /v1/dashboard/state`                      | Account JWT or `can_write_dashboard=true` | Update `default_days`, `focus_metric`, `visible_widgets`, `widget_order`, `targets`, or top `banner`                                                |
| `POST /v1/dashboard/pins`                        | Account JWT or `can_write_dashboard=true` | Create or idempotently upsert a pinned insight card by `id` (supports `ttl_hours`, encrypted at rest with AES-256-GCM)                              |
| `DELETE /v1/dashboard/pins/{pin_id}`             | Account JWT or `can_write_dashboard=true` | Remove a specific pin (or `DELETE /v1/dashboard/pins` to clear all pins)                                                                            |

## Webhook HMAC-SHA256 signature verification

When an HMAC Secret is set in VitaBridge, outbound Webhook `POST` requests include `X-VitaBridge-Delivery`, `X-VitaBridge-Timestamp`, `X-VitaBridge-Kind: sync | event`, and `X-VitaBridge-Signature: sha256=<hex>` computed over `"<timestamp>.<rawBody>"`:

```python
import hashlib, hmac

def verify_vitabridge_webhook(secret: str, timestamp: str, raw_body: bytes, sig_header: str) -> bool:
    msg = timestamp.encode("utf-8") + b"." + raw_body
    expected = "sha256=" + hmac.new(secret.encode("utf-8"), msg, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, sig_header.strip())
```

## Self-hosting `vitabridge-server` with Docker (optional)

You can run your own private node on a home NAS, Raspberry Pi, or Linux VPS using the prebuilt multi-arch GHCR images and setup script in `vitabridge-server`. It enables personal no-mail mode (`AUTH_ALLOW_EMAIL=false`, `AUTH_ALLOW_ANONYMOUS=true`), generates random AES-256-GCM and JWT keys plus a personal `VB-...` invite code, and keeps `CORS_ALLOW_ORIGINS=https://vitabridge.org` so the official [Web Dashboard](/en/dashboard/) still connects directly to your node:

```bash
git clone https://github.com/Loo1015/vitabridge-server.git
cd vitabridge-server

# Generate .env interactively (supports Cloudflare Tunnel, Caddy, Tailscale, or host Nginx)
./scripts/init-selfhost.sh

# Example: start with built-in Caddy automatic HTTPS
docker compose --env-file .env -f deploy/compose.selfhost.yml -f deploy/compose.caddy.yml up -d
```

For home servers without open ports, choose `tunnel` (Cloudflare Tunnel) or host `tailscale serve` / `tailscale funnel`. See the full [Self-Hosting Guide](https://github.com/Loo1015/vitabridge-server/blob/main/docs/SELF_HOSTING.md) for mode comparisons, backups, and troubleshooting.
