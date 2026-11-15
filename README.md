# 李酋长 铜带省就职档案

本项目使用 **Vue 3、TypeScript 与 Vite（通过 `vite-ssg` 静态预渲染）** 构建。站点随系统配色偏好切换深浅色外观，并提供部长与酋长头衔切换。页面包含双时区时钟、加冕动画与音效、印章以及 20 秒技能演练。

## 本地开发

本地环境需要 Node.js `^22.22.2`、`^24.15.0` 或 `>=26.0.0`。仓库根目录的 `.nvmrc` 默认指定 Node.js 22 主版本。

执行以下命令安装依赖并启动开发服务器。开发服务器默认监听 `http://localhost:5173`。

```bash
npm install
npm run dev
```

常用质量检查、构建和预览命令如下。执行 `npm run preview` 前必须先运行 `npm run build`。

| 分类       | 命令                   | 说明                                                        |
| ---------- | ---------------------- | ----------------------------------------------------------- |
| 本地开发   | `npm run dev`          | 启动 Vite 开发服务器，默认端口 `5173`                       |
| 日常检查   | `npm run format`       | 使用 Prettier 自动格式化代码                                |
| 日常检查   | `npm run format:check` | 运行 Prettier 格式校验                                      |
| 日常检查   | `npm run lint`         | 运行 ESLint 代码检查                                        |
| 日常检查   | `npm run typecheck`    | 运行 `vue-tsc --build --force` 类型检查                     |
| 日常检查   | `npm test`             | 运行 `vitest run` 单元测试                                  |
| 日常检查   | `npm run test:watch`   | 以监听模式运行 Vitest 测试                                  |
| 构建发布   | `npm run build`        | 执行类型检查并通过 `vite-ssg` 预渲染输出静态 `dist/` 目录   |
| 本地预览   | `npm run preview`      | 预览构建后的 `dist/` 产物，默认监听 `http://127.0.0.1:4173` |
| 浏览器验收 | `npm run test:browser` | 运行 Playwright 端到端冒烟测试                              |

## 浏览器验收

运行前按以下步骤准备环境与产物：

1. 执行 `npm run build` 生成静态预渲染产物。
2. 如本机未安装系统浏览器，运行 `npx playwright install chromium` 安装内置 Chromium。Linux CI 环境可参照 [.github/workflows/ci.yml](.github/workflows/ci.yml) 执行 `npx playwright install --with-deps chromium`。
3. 检查并释放 `4173` 端口。本地配置默认开启 `reuseExistingServer`，会直接复用该端口上残留的旧版预览服务。

准备完成后运行端到端测试：

```bash
npm run test:browser
```

[playwright.config.ts](playwright.config.ts) 按顺序探测环境变量 `CHROMIUM_PATH`、`/usr/bin/chromium` 与 `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`。上述路径均不存在时，测试回退使用 Playwright 内置 Chromium。

也可显式指定浏览器路径或通过环境变量调整测试目标。测试默认在 `/tmp/li-zambia-check` 目录生成四张截图。

```bash
CHROMIUM_PATH=/path/to/chromium npm run test:browser
```

| 环境变量         | 作用与约束                                                                                                                                            |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CHROMIUM_PATH`  | 显式指定 Chromium 或 Chrome 可执行文件路径                                                                                                            |
| `BASE_URL`       | 覆盖默认测试地址 `http://127.0.0.1:4173`。设置后 Playwright 不再自动启动本地预览服务。该地址必须指向预渲染产物服务，不可指向 `npm run dev` 开发服务器 |
| `SCREENSHOT_DIR` | 覆盖默认截图输出目录 `/tmp/li-zambia-check`                                                                                                           |

[tests/e2e/smoke.spec.ts](tests/e2e/smoke.spec.ts) 实际涵盖以下验证范围：

| 用例场景         | 视口配置      | 验证范围                                                                                                 |
| ---------------- | ------------- | -------------------------------------------------------------------------------------------------------- |
| 预渲染 HTML 检查 | HTTP 请求     | 校验首页返回 `lang="zh-CN"`、`data-server-rendered="true"` 与首屏标题                                    |
| 桌面端交互流程   | `1440 x 1000` | 校验头衔切换与刷新后 `data-mode` 持久化、阶段跳转、滑块快捷键、播放到 `100%`、印章计数以及 20 秒爆发演练 |
| 移动端布局流程   | `390 x 844`   | 校验无横向滚动条、切换部长模式以及登基大典区域布局（移动端不涵盖印章与 20 秒演练）                       |

## 静态托管

`npm run build` 生成的 `dist/` 目录可部署到静态网站托管服务。正式站点使用 `https://li-zambia.rv64gc.org/`。

构建流程会将 `public/404.html`、`public/_headers`、`public/assets/` 静态资源以及 `robots.txt` 和 `sitemap.xml` 复制到输出目录。`public/404.html` 为独立静态错误页，未引入构建打包的 Fontsource 字体。

`public/_headers` 仅在支持该语法的托管平台生效（例如 Cloudflare Pages 或 Netlify）。GitHub Pages 或通用 Nginx 等服务会忽略该文件，需要单独配置安全头与缓存规则。该文件对 `/assets/*` 路径设置了 1 年不可变缓存，而 `public/assets/` 下的静态文件在构建后不带内容哈希，因此更新该目录的图片或图标时必须修改文件名。

社交分享标签继续引用 `og-card-2026-10.jpg` 以保持爬虫兼容性。`public/assets/og-card-2026-10.webp` 作为轻量备用图存放在静态目录中。

## 目录结构

| 路径                  | 职责说明                                                                                                                |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `src/components/`     | 页面区块与交互组件。`coronation/` 子目录存放登基大典舞台 SVG 图层                                                       |
| `src/composables/`    | 加冕状态、数学计算、Canvas 特效、合成音效以及字体裁剪工具 `fontSubset.ts`                                               |
| `src/data/content.ts` | 仓库清单、竞选纲领与仪程步骤等静态数据                                                                                  |
| `src/fonts.ts`        | 引入 Fontsource 本地自托管字体                                                                                          |
| `vite.config.ts`      | Vite 与字符裁剪插件配置。插件在开发启动与构建阶段扫描源码用到的字符码点并裁剪未用分片，开发时新增字符需要重启开发服务器 |
| `public/`             | 静态资源目录，包含无哈希图片、图标、`404.html`、`robots.txt`、`sitemap.xml` 与 `_headers`                               |
| `tests/`              | `unit/` 存放 Vitest 单元测试，`e2e/` 存放 Playwright 端到端冒烟测试                                                     |

> 当前配置锁定 TypeScript `~5.9.3`（搭配 `vue-tsc` `^3.3.13`），因为 `vue-tsc` 与 TypeScript 7 的内部入口尚不兼容。升级 TypeScript 主版本后，运行 `npm run typecheck` 验证兼容情况。
