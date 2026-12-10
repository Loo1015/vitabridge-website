# 部署 VitaBridge 官网与 Web 看板

推荐使用 Cloudflare Pages（或 Workers Static Assets），无需将官网从 Cloudflare 迁移到自有 VPS。官网保持 100% 纯静态边缘分发（`vitabridge.org`），安装包走 Cloudflare R2（`dl.vitabridge.org`），云端热缓存与 API 走独立后端（`api.vitabridge.org` 或自托管 HTTPS 节点）。浏览器端 `/dashboard/`（及 `/en/dashboard/`）通过 HTTPS + CORS 直连后端接口，既保留全球 CDN 秒开与零源站带宽消耗，又不让 Cloudflare 静态层经手健康数据。

## Web 看板跨域直连配置（Cloudflare 静态站 + 独立 API 节点）

1. **官网 CSP（已内置）**：`public/_headers` 的 `Content-Security-Policy` 已配置 `connect-src 'self' https://api.vitabridge.org https:`，允许浏览器端看板向官方节点及用户填写的自托管 HTTPS 节点发起请求（纯 `http://` 非本地节点仍被浏览器安全策略拦截）。
2. **后端 CORS 白名单与看板限流**：升级 `vitabridge-server` 后，生产环境（`APP_ENV=production`）`CORS_ALLOW_ORIGINS` 默认仅放行 `https://vitabridge.org`（开发环境自动追加 `http://localhost:4321` 与 `http://127.0.0.1:4321`），同时启用每账号默认 60 次/分钟的看板限流（`DASHBOARD_RATE_LIMIT_PER_MINUTE=60`）。如果你部署了自定义预览域名或自托管前端域名，请在后端 `.env` 中补充：
   ```env
   CORS_ALLOW_ORIGINS=https://vitabridge.org,https://your-dashboard.example.com
   # 可选：按正则放行 Cloudflare Pages 预览子域
   # CORS_ALLOW_ORIGIN_REGEX=^https://[a-z0-9-]+\.vitabridge-website\.pages\.dev$
   DASHBOARD_RATE_LIMIT_PER_MINUTE=60
   ```
3. **Nginx 反代无需额外改 CORS**：仓库自带的 `nginx.conf.example` 会将 `Origin`、`Access-Control-Request-Method` 与 `Authorization` 原样透传给 FastAPI `CORSMiddleware` 处理，请勿在 Nginx 层重复添加 `Access-Control-Allow-Origin` 以免产生双响应头冲突。

## 同步支持设备目录（`src/data/devices.json`）

站内「支持设备目录」直接从 Android 仓库的 `DeviceType.java`、各 `DeviceCoordinator` 实现与中英文 `strings.xml` 提取，无需跳出站外查表。每次 Android 端新增或更新设备驱动后，可在本地运行：

```bash
python3 scripts/sync-devices.py --android-repo ../VitaBridge
```

脚本会自动刷新 `src/data/devices.json`（含品牌、中英文型号、6 大分类、实验性标记、配对密钥标记与体脂秤标准阻抗校准标记），随后提交并触发常规构建即可。

## 下载域名

1. 在 Cloudflare 创建 R2 存储桶。在存储桶的 **Settings → Custom Domains** 绑定 `dl.vitabridge.org`，并确认访问该域名使用 HTTPS。安装包放 R2，页面构建目录只存网页和资源。
2. 创建限制在该存储桶上的 R2 对象读写 API 凭据。在 **VitaBridge Android 仓库**的 Actions 仓库变量中设置 `VITABRIDGE_R2_BUCKET`。如最低系统版本有变化，一并设置 `VITABRIDGE_MIN_ANDROID`。
3. 在同一仓库的 Actions secrets 中设置 `VITABRIDGE_R2_ACCESS_KEY_ID`、`VITABRIDGE_R2_SECRET_ACCESS_KEY` 和 `VITABRIDGE_R2_ENDPOINT`。Endpoint 是 Cloudflare 提供的 S3 API 地址（`https://<account-id>.r2.cloudflarestorage.com`，按区选择对应端点）。部署钩子设为 `VITABRIDGE_DEPLOY_HOOK`。
4. 审阅并把 [示例工作流](release-sync.yml.example)复制到 Android 仓库的 `.github/workflows/release-sync.yml`。它监听正式发布的 GitHub Release（包括 prerelease），按附件 SHA-256 校验 APK，先上传有版本路径的两个文件，再发布 `latest.json` 并触发重建。若 Android 发版由 Actions 默认 `GITHUB_TOKEN` 创建 Release，GitHub 不会触发另一个 release 工作流。请使用能触发事件的发布认证方式，或将同步步骤接到 Android 发布工作流中的附件上传之后。
5. 首次上线前，用当时最新公开版本的已核验资产初始化桶（包含预发布版）。可以从 GitHub 下载 APK 和校验文件，核对后按照示例写入版本路径及清单。APK 使用 MIME `application/vnd.android.package-archive`，设置 `Content-Disposition: attachment; filename="..."`。验证 R2 直链能完整下载且哈希一致。若配置 Cloudflare 缓存规则，请对 `/latest.json` 绕过缓存。其余对象可以缓存。

`latest.json` 的 `tag` 是 GitHub 发布标签，`version` 去掉前缀 `v`，`published_at` 为 ISO 8601 日期，`size_bytes` 为 APK 精确字节数，`sha256` 为 64 位小写十六进制摘要。`apk_url` 是 R2 对象地址，`github_url` 是 GitHub 的同一 APK 直链，`notes_url` 是 GitHub 发布页，`min_android` 形如 `7.0`。构建按 R2 清单、[官方发布镜像](https://api.vitabridge.org/v1/app/releases)、GitHub Releases API、仓库中的 [release.json](../src/data/release.json) 顺序取用发布数据。缺少 SHA-256 时读取同一版本的 `.sha256` 附件。构建日志与静态 `/release.json` 记录选中的来源和版本。

官方镜像和 GitHub API 不提供最低 Android 版本，构建使用仓库 `release.json` 中的 `min_android`。调整最低版本时，同时更新 R2 清单与仓库配置。

## Pages 项目与正式域名

1. 发布官网仓库后，在 **Workers & Pages → Create → Pages → Connect to Git** 创建项目，选择官网仓库与生产分支。构建命令为 `npx --yes pnpm@12.9.1 build`，输出目录 `dist`。设置 `NODE_VERSION=24` 与 `ASTRO_TELEMETRY_DISABLED=1`。可在构建环境中提供 `GITHUB_TOKEN`，提高 GitHub 星标数与发布 API 请求额度。令牌仅在构建时使用。
2. 在项目的 **Settings → Builds & deployments → Deploy hooks** 创建生产分支的钩子，将地址作为前述 Actions secret 保存。
3. 在 **Custom domains** 添加 `vitabridge.org`，验证证书和 DNS。让 `www.vitabridge.org` 指向已代理的入口，并通过 Cloudflare Redirect Rule 将原路径与查询参数以 301 保留到根域。使用 Pages 在项目里绑定 `www` 时，`public/_redirects` 也提供域名跳转。
4. 审定六份双语政策，补全运营主体、隐私联系邮箱与数据删除请求邮箱，去掉两种语言版本的待审状态。验证双语首页、支持设备目录、Web 数据看板（`/dashboard/` 与 `/en/dashboard/`）、双语文档、正确的双语 404、移动设备 APK 下载、SHA-256 与 `/sitemap-index.xml`。

Cloudflare Workers 预览可在本地运行 `npx wrangler dev`，它读取 [wrangler.jsonc](../wrangler.jsonc) 及同一份 `dist`。如果使用 Workers 托管，请在控制台绑定根域并通过 Redirect Rule 处理 `www`；Workers Static Assets 的 `_redirects` 不支持以主机名匹配来源。

[Cloudflare Pages 自定义域](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Pages 部署钩子](https://developers.cloudflare.com/pages/configuration/deploy-hooks/) · [R2 公共存储桶](https://developers.cloudflare.com/r2/buckets/public-buckets/) · [Workers 静态 404](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/) · [GitHub 工作流触发](https://docs.github.com/actions/how-tos/writing-workflows/choosing-when-your-workflow-runs/triggering-a-workflow)
