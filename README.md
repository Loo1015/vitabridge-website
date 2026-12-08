# VitaBridge 官网

[vitabridge.org](https://vitabridge.org) 的 Astro 静态站点，提供 VitaBridge 介绍、Android APK 下载、使用指南和政策。默认简体中文，英文在 `/en/`。Android App 源码在 [VitaBridge](https://github.com/Loo1015/VitaBridge)。

```sh
npx --yes pnpm@12.9.1 install --frozen-lockfile
npx --yes pnpm@12.9.1 dev
npx --yes pnpm@12.9.1 build
npx --yes pnpm@12.9.1 test:smoke
```

双语营销页面共享 Astro 视图，文案在 `src/copy`。Starlight 文档在 `src/content/docs`，政策草稿在 `src/content/legal`。Cloudflare 和 APK 分发步骤见 [部署说明](ops/DEPLOY.md)。

官网源自 MIT 许可的 [ScrewFast](https://github.com/mearashadowfax/ScrewFast)，版权及许可见 [LICENSE](LICENSE)。App 和随站发布的截图、配图来自 [VitaBridge](https://github.com/Loo1015/VitaBridge) 项目。Barlow Semi Condensed 字体按 [SIL Open Font License](https://openfontlicense.org/) 分发。
