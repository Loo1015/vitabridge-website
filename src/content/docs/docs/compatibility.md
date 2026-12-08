---
title: '兼容性 FAQ'
description: '查询设备、手机版本、自动导出和体脂秤监听的限制。'
---

## <span class="heading-phrase">支持哪些设备</span><span class="heading-phrase">和手机？</span>

VitaBridge 基于 Gadgetbridge 的设备驱动。请按型号查询[支持设备](/devices/)与 [Gadgetbridge 设备列表](https://gadgetbridge.org/gadgets/)。部分设备需要先获取配对密钥。支持 Android 7.0（API 24）以上版本。目前无法运行于 iOS 和 HarmonyOS NEXT。

- Android 7 依赖常规连接，缺少 Android 8 引入的伴侣设备关联和体脂秤硬件过滤扫描。
- Android 8–11 的 BLE 扫描通常需要系统定位开关。Android 12 起使用「附近设备」权限。
- Android 13 起，侧载应用的通知使用权可能需要先允许受限设置。
- Android 14 起，支持的系统将 Health Connect 集成到系统设置。Android 9–13 上是否可用取决于系统与 Health Connect 安装情况。

## <span class="heading-phrase">没有 Health Connect，</span><span class="heading-phrase">哪些功能还能用？</span>

蓝牙同步、通知、本机图表以及从设备读取的训练记录仍可使用。公共节点可接收来自 VitaBridge 本机记录的云同步。依赖 Health Connect 的互通、定时增量 JSONL 和 Webhook 同步需要它可用。有条件触发的称重及晨起 Webhook 事件可以独立使用。

## <span class="heading-phrase">为什么 JSONL 导出</span><span class="heading-phrase">适合本机目录？</span>

使用 Android 文件选择器直接选择云盘时，写入依赖云盘应用的后台 DocumentsProvider。系统休眠或限制后台时，导出可能失败。可以选本机目录，例如「内部存储/VitaBridge」，再用自己选定的同步工具同步该目录。应用未内置 Google Drive REST API 直连。

## <span class="heading-phrase">第二天上秤</span><span class="heading-phrase">能自动读数吗？</span>

支持的体脂秤在 Android 8 及以上可以用后台 BLE 扫描触发连接。开启相应监听模式，站稳约 5–10 秒。Android 8–11 检查定位开关，Android 12 及以后检查「附近设备」。部分通用 BLE 秤可全天或手动监听，但「称重后自动休眠」由其自身行为决定。功能也会受系统省电设置影响。

## <span class="heading-phrase">划掉应用后</span><span class="heading-phrase">通知为什么会断？</span>

手机系统可能停止第三方应用的后台服务。请查看[后台连接指引](/docs/background/)。

## 应用有哪些语言？

VitaBridge 的主要界面支持简体中文和英文。部分上游设备专用页面随 Gadgetbridge 的翻译而变化。

来源：[VitaBridge 兼容性 FAQ](https://github.com/Loo1015/VitaBridge/blob/master/docs/VITABRIDGE_COMPATIBILITY_FAQ.md)。
