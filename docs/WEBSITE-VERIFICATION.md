# VitaBridge 官网交付与本地验收

已在 `vitabridge-website` 的 `main` 分支实现 P0 站点骨架与 P1 双语内容，并准备 P2 分发工作流和 Cloudflare 部署步骤。现有 Git 远程为 `template`。发布、DNS 与 R2 开通仍待站点所有者操作。

## 代码提交

- `2f50d88` — 双语官网、Starlight 文档、Cloudflare 静态资源配置、下载和星标数据。
- `343dd17` — APK 分发工作流示例、部署步骤和官网 README。
- `dcaa68f` — 首轮 Playwright 与 Lighthouse 验收。当前提交更新了发布数据解析和截图。完整记录可用 `git log --oneline template/main..main` 查看。

## 路由

中文位于根路径，英文在同一路径前加 `/en`。两种语言都有独立的未找到页面。

| 中文路径                                                                 | 页面                                               |
| ------------------------------------------------------------------------ | -------------------------------------------------- |
| `/`                                                                      | 首页                                               |
| `/features/`、`/devices/`、`/ai/`                                        | 功能、设备兼容性、AI 助理                          |
| `/download/`、`/download/thanks/`                                        | APK 版本、校验与备用下载，自动发起下载的感谢页     |
| `/docs/`、`/docs/compatibility/`、`/docs/mcp-rest/`、`/docs/background/` | 使用指南、兼容性、MCP 与 REST、后台连接            |
| `/legal/`                                                                | 政策与许可目录                                     |
| `/legal/privacy/`、`/legal/cloud-terms/`、`/legal/health-disclaimer/`    | 隐私政策、云服务条款、健康免责声明                 |
| `/legal/data-deletion/`、`/legal/license/`、`/legal/trademarks/`         | 账户与数据删除、开源许可及致谢、商标与品牌中立声明 |

## 验收结果

- `pnpm build` 通过。Astro 检查 0 错误、0 警告，生成 36 个 HTML 页面。最大静态文件为中文演示 GIF，1,572,633 字节，低于 Cloudflare 单文件 25 MiB 上限。
- `pnpm test:smoke` 通过 38 项路由和内容检查，包括双语页面、双语 404、政策草稿标记、下载和站点地图。冒烟会以本次构建生成的 `/release.json` 为基准，核对双语 HTML 的版本、首页 JSON-LD、下载链接及校验值。Wrangler 本地预览也实测 `/en/` 返回 200、英文深层无效链接返回 404。
- Playwright 在 390 px 和 1440 px 检查了双语双主题和横向溢出。验证了移动导航、FAQ 展开、演示 GIF 播停、语言切换、主题在营销页与 Starlight 间保留、感谢页发起下载与 Issues 链接。在 Starlight 搜索 Health Connect 可找到兼容性指南。十张截图在下方。
- 本次构建从官方发布镜像解析到 `v0.1.0-beta.2`。R2 域名尚无法解析，镜像没有摘要字段，构建从 GitHub `.sha256` 附件读取摘要。已下载实际官方 APK，大小 26,541,627 字节，SHA-256 为 `550493873f0a1e775d946b2d7f19f70c75d35f2d5af10d898f5151087c3bd5ec`，与附件及 GitHub 发布资产元数据一致。自动下载用浏览器内的测试响应验证。[GitHub 发布页](https://github.com/Loo1015/VitaBridge/releases/tag/v0.1.0-beta.2)
- 模拟构建验证了 R2 缺少摘要时读取附件、R2 清单过旧且镜像缺 APK 大小时改用 GitHub API，以及三项联网来源全部不可用时使用仓库快照。将模拟构建的首页版本替换成旧版本后，冒烟测试按预期报错。
- Cloudflare 分发 YAML 和 Bash 语法通过检查。发版同步、R2 访问、部署钩子和生产自定义域尚待实际联调。Workers 本地预览会忽略 Pages 专用的主机名跳转规则，使用 Workers 时应按部署说明在 Cloudflare 配置 `www` 跳转。[部署说明](../ops/DEPLOY.md)

首轮 Lighthouse 13.7.0 用本地 Cloudflare 预览和 Chrome 158 审计中文首页。

| 模式 | 性能 | 无障碍 | SEO | 最大内容渲染 |
| ---- | ---: | -----: | --: | -----------: |
| 桌面 |  100 |    100 | 100 |        0.3 s |
| 手机 |  100 |    100 | 100 |        1.6 s |

最终报告中，语言切换与导航 GitHub 按钮的可访问名称包含相应的可见标签。浏览器也验证了首页常规加载没有第三方请求。实际用户网络、浏览器和设备会影响生产性能。

### 截图

| 页面     | 390 px 浅色                               | 390 px 深色                              | 1440 px 浅色                               | 1440 px 深色                              |
| -------- | ----------------------------------------- | ---------------------------------------- | ------------------------------------------ | ----------------------------------------- |
| 中文首页 | [截图](screenshots/home-zh-light-390.jpg) | [截图](screenshots/home-zh-dark-390.jpg) | [截图](screenshots/home-zh-light-1440.jpg) | [截图](screenshots/home-zh-dark-1440.jpg) |
| 英文首页 | [截图](screenshots/home-en-light-390.jpg) | [截图](screenshots/home-en-dark-390.jpg) | [截图](screenshots/home-en-light-1440.jpg) | [截图](screenshots/home-en-dark-1440.jpg) |

另有[下载页](screenshots/download-zh-light-1440.jpg)与[隐私政策](screenshots/privacy-zh-light-1440.jpg)的中文桌面浅色截图。

## 隐私政策核查

Android 源文件路径相对于 `app/src/main/java/nodomain/freeyourgadget/gadgetbridge/vitabridge/`。服务端路径相对于 `vitabridge-server`。

| 已核对的行为                                                                                                                                                                           | 源文件及证据                                                                                                                                                                                                                         |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 云同步默认关闭，一键接入可启用并带入最近 30 天记录                                                                                                                                     | Android `VitaBridgePrefs.kt`、`ui/VitaBridgeAccountActivity.kt`、`ui/VitaBridgeDataOutletsActivity.kt`、`VitaBridgeCloudClient.kt`                                                                                                   |
| 云上传包括健康与运动摘要、结构化训练、聚合曲线和有界单次运动序列。禁止原始蓝牙地址、通知正文和未整理原始数据。自由文本备注与简化路线分别为默认关闭的开关，裁剪端点是默认开启的独立设置 | Android `VitaBridgeCloudCollector.kt`、`VitaBridgeCloudPayloadBuilder.kt`、`VitaBridgePrefs.kt`。服务端 `app/ingest/schemas.py`、`app/ingest/processor.py`                                                                           |
| 公共节点健康载荷以 AES-256-GCM 静态加密。邮件账号查找使用 HMAC，保存的可恢复邮箱加密，验证码交邮件服务发送。服务端可解密响应查询。实时同步与历史补传分别保留 30 天与 7 天              | 服务端 `app/crypto.py`、`app/auth/router.py`、`app/auth/mailer.py`、`app/config.py`、`app/tasks/retention.py`。已读公开 [healthz](https://api.vitabridge.org/healthz) 和 [REST 接入指南](https://api.vitabridge.org/v1/health/guide) |
| 只读密钥可撤销。清空云数据与删除账户是不同操作。账户删除清理相关记录、会话与密钥，手机记录由手机管理                                                                                   | Android `VitaBridgeCloudClient.kt`、`ui/VitaBridgeAccountActivity.kt`。服务端 `app/auth/router.py` 的密钥、清空和删除端点及 `app/mcp_server/rest_router.py` 的只读授权                                                               |
| 诊断报告需预览与确认，免账户，可附说明和邮箱。上传按 IP 限流，报告 30 天到期。政策明确设备问题报告自 2026 年 12 月 8 日发布的第二个公测版起提供                                        | Android `diagnostics/VitaBridgeDiagnosticsActivity.kt`、`diagnostics/VitaBridgeDiagnosticsUpload.kt`，已用 Git 确认 `794d3944ef` 是 `v0.1.0-beta.2` 的祖先提交。服务端 `app/diagnostics.py`、`app/tasks/retention.py`                |
| 更新检查通过官方公开版本镜像，按需回退 GitHub，请求客户端标识可包含当前版本。天气、Webhook 和本机导出由用户分别选择                                                                    | Android `VitaBridgeAppUpdater.kt`、`ui/VitaBridgeUpdateUi.kt`、`VitaBridgeWeatherFetcher.kt`、`VitaBridgeWebhookClient.kt`、`ui/VitaBridgeDataOutletsActivity.kt`。服务端 `app/updates.py`                                           |

App 英文及简体中文 `vitabridge_permission_strings.xml` 的 `vb_permissions_privacy_policy_body` 都有「不上传至 VitaBridge 服务器」的绝对表述，仅列天气、Webhook 和外链。这与可选云同步、用户确认后的诊断报告、官方节点更新检查三项实际行为冲突。官网草稿已分别说明用途、数据范围、保留期和用户控制。Android 仓库的文案更新需另行处理。

## 上线前待审核

六份政策的中文和英文页面均标记 `draft_review: true`，共 12 个草稿。分别为隐私政策、云服务条款、健康免责声明、账户与数据删除、开源许可、商标与品牌中立声明。

- 隐私政策填写运营主体和隐私联系邮箱。
- 账户与数据删除填写删除请求受理邮箱。
- 逐项审定政策、开通 R2 与官网域名，并验证 APK 分发和部署钩子。依工作流示例填写的环境变量与 secret 名称见[部署说明](../ops/DEPLOY.md)。
