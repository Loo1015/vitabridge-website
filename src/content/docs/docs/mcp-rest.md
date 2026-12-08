---
title: 'MCP 与 REST 接入'
description: '用可撤销的只读密钥配置个人 AI 助理或脚本。'
---

## 在手机上准备

1. 打开「设置 → 导出与推送」或「设备 → 数据出口」，选择一键 AI 接入。
2. 在公共节点注册或登录并启用同步。接入时可同步最近 30 天的记录。按需发起更长历史补传。
3. 点按「复制一行配置」并交给支持远程 MCP 的客户端，也可在高级选项里复制 MCP JSON 或 REST 配置。为每个助理创建一把独立的只读密钥。

## 连接地址

- 远程 MCP（Streamable HTTP）：`https://api.vitabridge.org/mcp`
- 只读 REST 基础路径：`https://api.vitabridge.org/v1/health`
- [实时 REST 说明、参数和示例](https://api.vitabridge.org/v1/health/guide)

REST 和 MCP 客户端使用自己的只读密钥作为 HTTP Bearer 凭据。如果客户端无法发送自定义请求头，请使用支持远程 MCP 认证的客户端，或者用能发送请求头的脚本。请勿把真实密钥贴到公共聊天或 Issues。

按需查询总结、睡眠、体重与运动记录使用 MCP 或 REST。如果需要接收自动通知，可以配置自己的 HTTPS Webhook，或轮询 REST 事件接口。你还可以[自建节点](https://github.com/Loo1015/vitabridge-server)，并在应用「高级」中填写相应服务地址。
