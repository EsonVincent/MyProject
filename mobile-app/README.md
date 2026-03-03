# AI 理财助手 · 移动 App（React Native / Expo）

本目录为基于 PRD 的 **App 版前端原型**，使用 **React Native + Expo** 实现，适合在 iOS / Android 手机上运行。

结构概览：

- `App.tsx`：导航容器与头部 / 底部公共布局。
- `src/screens/*Screen.tsx`：对应 PRD 中的主要功能模块：
  - `HomeScreen`：首页入口。
  - `ProductInsightScreen`：智能产品解读。
  - `AdvisorScreen`：AI 理财顾问（风险测评 + 推荐示意）。
  - `FinancialHealthScreen`：财务健康诊断示意。
  - `PlanningScreen`：场景化理财规划示意。
  - `EducationScreen`：投资者教育中心示意。

目前所有数据仍为前端示例数据，便于你先验证交互与信息结构。

## 本地运行（建议）

1. 全局安装 Expo CLI（如未安装）：

```bash
npm install -g expo-cli
```

2. 进入 `mobile-app` 目录并安装依赖：

```bash
cd mobile-app
npm install
```

3. 启动项目：

```bash
npm start
```

4. 使用手机上的 Expo Go 扫描终端中的二维码，即可在真机预览 App 版界面。

> 如需生成正式 APK / IPA，可在后续根据 Expo 官方文档配置打包流程。

