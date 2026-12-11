---
title: 'MCP、REST、可控看板与自建节点'
description: '用细粒度密钥连接个人 AI 助理、操控网页看板、校验 Webhook 签名或用 Docker 自托管服务端。'
---

## 「按需拉取」与「主动推送 / 看板联动」怎么选？

| 模式                            | 通道                                           | 适用场景                                                                            | 部署门槛                                                                                 |
| ------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **按需拉取（Pull · 主力）**     | 远程 MCP (`/mcp`) / 只读 REST (`/v1/health/*`) | 在 Claude Code、Cursor、OpenClaw、Hermes 等对话中随时追问睡眠、体脂、训练与多周趋势 | **零门槛首选**：免内网穿透，手机开启云同步后复制一句话或贴入 MCP JSON 即用               |
| **可编程网页看板（Web + API）** | `/dashboard/` + `/v1/dashboard/*`              | 在浏览器查看图表、签发密钥，或授权 Agent 向看板推送每日恢复置顶卡片与目标线         | **纯前端直连**：官网仅托管静态资源，浏览器通过 HTTPS + CORS 直连 API 节点                |
| **主动推送（Push · 进阶）**     | HTTPS Webhook 或 `/v1/health/events` 游标轮询  | 清晨上秤或睡醒同步后立即触发早安简报自动化工作流                                    | 直推 Webhook 需自备公网 HTTPS 端点或 Tailscale；无公网入站时推荐用 `events` 游标定时轮询 |

## 在手机或网页看板准备密钥

1. 打开 VitaBridge **「设置 → 导出与推送 → 一键接入 AI 助理」**，用邮箱验证码注册登录公共节点 `https://api.vitabridge.org`（首次登录自动同步最近 30 天记录，可按需触发 90 天 / 1 年 / 全量历史临时补传）。
2. 点按 **「复制一句话接入指令」** 直接发给你的 Agent；也可登录站内 **[数据看板与 API 控制台](/dashboard/)** 为不同工具签发独立标签的 `vb_mcp_xxx` 密钥（单账号最多 10 把，可随时单独撤销）。
3. **细粒度看板写权限（可选）**：所有 `vb_mcp_xxx` 密钥对健康记录**永远只读**（手机本地数据库为唯一真源）；若勾选「允许通过 API 控制看板 (`can_write_dashboard`)」，该密钥可额外调用 `/v1/dashboard/pins` 与 `/v1/dashboard/state` 为你置顶 AI 洞察卡片或调整看板焦点指标。

## 标准连接地址与配置示例

- 远程 MCP（无状态 Streamable HTTP）：`https://api.vitabridge.org/mcp`
- 只读健康 REST 基础路径：`https://api.vitabridge.org/v1/health`
- 可编程看板控制基础路径：`https://api.vitabridge.org/v1/dashboard`
- 服务端实时自描述说明：[实时 REST 说明、参数和示例](https://api.vitabridge.org/v1/health/guide)

### 免安装免注册体验：公开只读 Demo Key

如果你还没安装 Android App，想先在 Claude、Cursor、OpenClaw 或 Hermes 里实际测试 9 个健康查询工具的返回结构，可直接访问 [服务端实时接入说明](https://api.vitabridge.org/v1/health/guide)（或 JSON 版 `https://api.vitabridge.org/v1/health/guide?format=json`）复制公共节点发布的 `vb_mcp_demo_*` 只读体验密钥与配置片段：

- **完全隔离、零隐私风险**：Demo 密钥仅查询每日按 UTC 自动刷新的纯合成只读内存样本库（含睡眠分期、体脂、训练与分钟级曲线），与真实用户数据库零接触，且自动受单 IP 与全局限流保护。
- **严格只读**：所有数据写入、账号接口与看板修改接口均返回 `403`。体验满意后，前往 [下载页](/download/) 或 [GitHub](https://github.com/Loo1015/VitaBridge) 连接你自己的穿戴设备与体脂秤即可。

### MCP 客户端 JSON 配置（Claude Desktop / Cursor / Claude Code）

```json
{
  "mcpServers": {
    "vitabridge": {
      "type": "http",
      "url": "https://api.vitabridge.org/mcp",
      "headers": {
        "Authorization": "Bearer vb_mcp_替换为你的密钥"
      }
    }
  }
}
```

### REST 快速连通性与 Agent 置顶看板卡片示例

```bash
# 1. 查询最近 7 天健康总览（自动按天聚合）
curl -sS -H "Authorization: Bearer $VITABRIDGE_MCP_TOKEN" \
  "https://api.vitabridge.org/v1/health/overview?days=7"

# 2. 由 AI 助理向网页看板推送/幂等更新一张晨起恢复卡片（需开启密钥的 can_write_dashboard）
curl -sS -X POST "https://api.vitabridge.org/v1/dashboard/pins" \
  -H "Authorization: Bearer $VITABRIDGE_MCP_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "morning-brief",
    "title": "HRV 64 ms · 恢复良好，适合按计划推日训练",
    "body": "昨晚主睡眠 7h15m（深睡 1h42m），静息心率较 7 日基线下降 2 bpm。",
    "tone": "good",
    "metric": "hrv",
    "value_label": "64 ms",
    "source_label": "Hermes Agent",
    "ttl_hours": 18
  }'
```

## 9 大只读健康查询端点（REST 与 MCP 一一对应）

当 `granularity=auto` 时，服务端按查询跨度自动降采样：`1–90 天 → day`、`91–365 天 → week`、`>365 天 → month`。解析结果前请先检查 `meta.truncated`、`meta.available_from` 与 `meta.hint`。

| REST 路径                                     | 对应 MCP 工具名        | 核心参数与返回内容                                                                                                                           |
| --------------------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /v1/health/overview`                     | `get_health_overview`  | `days=7`, `start_date`, `end_date`, `granularity` — 步数、热量、静息/平均心率、HRV、血氧、压力、主睡眠、最新体重/体脂及训练次数汇总          |
| `GET /v1/health/sleep`                        | `get_sleep_analysis`   | `days=14`, `include_naps=true`, `include_stages=false` — 深/浅/REM/清醒时长、清醒次数、睡眠心率、小睡及可选逐段分期时间轴                    |
| `GET /v1/health/body-composition`             | `get_body_composition` | `days=30`, `start_date`, `end_date` — 每次称重的体重、BMI、校准后稳定体脂率、去脂体重、肌肉量、基础代谢及区间差值                            |
| `GET /v1/health/workouts`                     | `get_workouts`         | `days=14`, `category`, `limit=50` — 运动时长、千卡、Z1–Z5 心率区间、无坐标配速分段 `km_splits`、Open Gym 力量动作组数                        |
| `GET /v1/health/workouts/{record_key}/series` | `get_workout_series`   | `max_points=360`（最高 `3600`）— 30 天热缓存内单次训练的高频 `t_sec`、`hr`、`pace_sec_per_km`、`altitude_m`、`cadence_spm` 曲线              |
| `GET /v1/health/intraday`                     | `get_intraday_series`  | `date=YYYY-MM-DD`, `metric=hr\|steps\|stress\|spo2`, `resolution=1h\|15m\|5m\|1m` — 单日分钟级桶聚合或 1m 紧凑 `[minute_offset, value]` 曲线 |
| `GET /v1/health/vitals`                       | `get_vitals`           | `metric`（必填：如 `resting_hr`, `hrv`, `spo2`, `stress`, `blood_pressure`, `vo2_max` 等 17 项）, `days=30` — 单项体征趋势                   |
| `GET /v1/health/events`                       | `get_recent_events`    | `cursor`, `types=scale_weighed,morning_wakeup`, `limit=20` — 增量事件流（无游标或游标过期时仅返回近 24 小时，保存 `next_cursor` 静默轮询）   |
| `GET /v1/health/devices`                      | `get_devices_status`   | 无参数 — 已配对穿戴与体脂秤的最新电量、连接状态与截断地址哈希（绝不存储真实蓝牙 MAC）                                                        |

## 可编程看板控制端点（`/v1/dashboard/*`）

| 方法与路径                                       | 所需权限                                    | 用途说明                                                                                              |
| ------------------------------------------------ | ------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `GET /v1/dashboard/snapshot`                     | 账号 JWT 或任意 `vb_mcp_*`                  | 单次请求聚合返回配额摘要、看板布局状态、置顶卡片、总览、睡眠、体成分、运动、日内曲线、设备与事件      |
| `GET /v1/dashboard/intraday`                     | 账号 JWT 或任意 `vb_mcp_*`                  | 轻量拉取单日高精度日内曲线（支持切换 `date` / `metric` / `resolution`，无需重载整份快照）             |
| `GET /v1/dashboard/workouts/{record_key}/series` | 账号 JWT 或任意 `vb_mcp_*`                  | 轻量拉取单次训练的高频心率/配速/海拔曲线（供网页看板账号会话与密钥会话共用）                          |
| `GET /v1/dashboard/state`                        | 账号 JWT 或任意 `vb_mcp_*`                  | 读取当前看板标题、默认天数、焦点指标、模块显隐顺序、目标线与有效置顶卡片                              |
| `PATCH /v1/dashboard/state`                      | 账号 JWT 或 `can_write_dashboard=true` 密钥 | 编程更新 `default_days`、`focus_metric`、`visible_widgets`、`widget_order`、`targets` 或顶部 `banner` |
| `POST /v1/dashboard/pins`                        | 账号 JWT 或 `can_write_dashboard=true` 密钥 | 新增或按 `id` 幂等覆盖一张 AI 置顶洞察卡片（支持 `ttl_hours` 自动过期，真·1A 加密落盘）               |
| `DELETE /v1/dashboard/pins/{pin_id}`             | 账号 JWT 或 `can_write_dashboard=true` 密钥 | 移除指定置顶卡片（不带 `pin_id` 调用 `DELETE /v1/dashboard/pins` 可清空全部卡片）                     |

## Webhook HMAC-SHA256 签名校验规范

在应用内配置自定义 HTTPS Webhook 与 HMAC Secret 后，每次推送均携带幂等头 `X-VitaBridge-Delivery`、秒级时间戳 `X-VitaBridge-Timestamp`、事件类型 `X-VitaBridge-Kind: sync | event`（及 `X-VitaBridge-Event`）与签名头 `X-VitaBridge-Signature: sha256=<hex>`。消费端用 `HMAC-SHA256(secret, "<timestamp>.<rawBody>")` 常量时间比对即可：

```python
import hashlib, hmac

def verify_vitabridge_webhook(secret: str, timestamp: str, raw_body: bytes, sig_header: str) -> bool:
    msg = timestamp.encode("utf-8") + b"." + raw_body
    expected = "sha256=" + hmac.new(secret.encode("utf-8"), msg, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, sig_header.strip())
```

## Docker 快速自建节点（可选）

如果你希望将热缓存运行在自己的家庭 NAS、树莓派或 Linux VPS 上，可以直接使用 `vitabridge-server` 仓库提供的 GHCR 预构建镜像与初始化脚本（默认生成个人免邮箱匿名认证、随机 AES-256-GCM 静态加密密钥、`VB-...` 邀请码，并保留 `CORS_ALLOW_ORIGINS=https://vitabridge.org` 以继续直连官网[数据看板](/dashboard/)）：

```bash
git clone https://github.com/Loo1015/vitabridge-server.git
cd vitabridge-server

# 交互生成 .env（支持 Cloudflare Tunnel / Caddy / Tailscale / 宿主机 Nginx）
./scripts/init-selfhost.sh

# 例：使用内置 Caddy 自动签发 HTTPS 证书启动
docker compose --env-file .env -f deploy/compose.selfhost.yml -f deploy/compose.caddy.yml up -d
```

如处于内网或 NAS（无公网开放端口），可在初始化时选择 `tunnel`（Cloudflare Tunnel）或宿主机 `tailscale serve` / `tailscale funnel`。完整方案对比、备份与排障步骤见 [vitabridge-server 自托管指南](https://github.com/Loo1015/vitabridge-server/blob/main/docs/SELF_HOSTING_ZH.md)。
