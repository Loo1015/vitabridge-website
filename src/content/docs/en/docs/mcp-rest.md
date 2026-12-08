---
title: 'MCP and REST setup'
description: 'Connect a personal assistant or script using a revocable read-only key.'
---

## Set up on your phone

1. Go to Settings → Export & push or Devices → Data outlets and open the one-click AI setup.
2. Register or sign in to the public node and enable sync. The setup can sync the most recent 30 days. Request a historical backfill if you need a longer range.
3. Copy the one-line setup prompt to a client that supports remote MCP. Advanced setup can also copy MCP JSON or REST configuration. Create a separate read-only key for each assistant.

## Endpoints

- Remote MCP (Streamable HTTP): `https://api.vitabridge.org/mcp`
- Read-only REST base URL: `https://api.vitabridge.org/v1/health`
- [Live REST guide, parameters and examples](https://api.vitabridge.org/v1/health/guide)

The REST or MCP client sends its own read-only key as an HTTP Bearer credential. If the client cannot send custom request headers, try a client that supports remote MCP authentication or a script that can set the header. Keep real keys out of public chats and Issues.

Use MCP or REST to query summaries, sleep, weight and workouts. For automatic updates, configure an HTTPS Webhook on infrastructure you control, or poll the REST events endpoint. To [self-host the server](https://github.com/Loo1015/vitabridge-server), enter your node URL in the app’s advanced settings.
