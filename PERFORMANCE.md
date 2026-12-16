# 性能审查与优化记录

测量日期：2026-12-16。生产构建 + `vite preview`，Chromium（Playwright）。
移动端模拟条件：390 × 844、4x CPU 降速、slow 4G（1.6 Mbps 下行 / 750 Kbps 上行、150 ms RTT）。桌面端为本地未限速。
首页 QA 证据：`.shots/final-round4/report.json`；案例 QA：`.shots/case-final-r4/report.json`；冷启动资源测量：`.tmp` 临时脚本（已在交付前清理）。

## 结论

- 视频与图片体积已大幅压缩：源视频合计 **349.6 MB** → 交付视频合计 **55.2 MB**（-84.2%）；Hero 从 87.8 MB 降到 6.69 MB；所有图片合计约 1.06 MB，且按需加载。
- 首页首屏：桌面 LCP **924 ms**、移动 LCP **1668 ms**、CLS 0；Loader 约 **1.70 s**；零控制台错误、零失败请求、零横向溢出、滚动 FPS 120 / 120。
- WebGL 只服务于首页桌面端的 Hero 下方背景；移动端、减少动效和案例页完全不加载 WebGL。滚动更新统一走 GSAP ticker，没有自建 `scroll` / `rAF` 循环。已修复 Grainient 无条件绑定指针事件的问题。
- 仍存在的已知项：案例页移动端 LCP 约 **2.9–3.5 s**（最终 `/work/tuimen` 为 2.94 s；SPA 首帧由 JS 渲染，超过 2.5 s 目标）；字体仍是最大首屏资源（约 404 KB）；e-class 源视频是 960×544 录屏，压缩空间有限；canonical / sitemap 需要正式域名。

## 1. 视频与图片体积

| 资源 | 源文件 | 交付文件 | 处理 |
|---|---:|---:|---|
| Hero Showreel | 87.84 MB | **6.69 MB** | 1600×666，H.264 High，CRF 29，30 fps，无音轨；裁去底部字幕区；`preload="none"` |
| 《推门》 | 76.05 MB | **6.20 MB** | 1280×720，CRF 29，AAC 96k |
| 《震波沙场》 | 50.08 MB | **4.54 MB** | 1280×720，CRF 29，AAC 96k |
| 《金融反诈》 | 21.26 MB | **12.00 MB** | 1280×720，CRF 26，AAC 96k |
| 《校易班》 | 26.32 MB | **17.30 MB** | 源为 960×544 录屏，保持源分辨率，CRF 29，AAC 96k |
| 《空间与场域》 | 88.02 MB | **8.43 MB** | 4K 源 → 1280×720，CRF 29，AAC 96k |
| **合计** | **349.58 MB** | **55.16 MB** | **-84.2%** |

- 除 Hero 外，案例视频全部 `preload="none"`，只有用户点击播放后才下载媒体；案例首屏只预加载封面图（62.9 KB 级）。
- 图片：`public/media` 下 18 个 WebP 合计 1.06 MB；首页桌面首屏只需 40.6 KB 桌面海报，移动端只需 18.3 KB 竖版海报。案例画廊图片为 `loading="lazy"`。
- 原先 `public/media/work/*` 与 `public/media/video/*` 的 4K / 10 Mbps 源文件已全部替换为上述交付文件。
- 图片原始素材（`src/assets` 或上传原图）不在构建产物内。

## 2. WebGL 动态背景（Grainient）

- 只在 `/`、桌面（宽度 > 900 px）且 `prefers-reduced-motion` 不生效时挂载；移动端使用静态渐变，案例页和 404 不加载 WebGL。
- `Home.tsx` 中 `interactive={false}`、`stir={0}`、`clickSwirl={false}`；组件仅在这两个需求打开时才绑定 `pointermove` / `pointerdown` / `pointerleave`，因此默认没有任何全局指针监听。
- `IntersectionObserver` 在画布离屏时暂停渲染；`visibilitychange` 在标签页隐藏时暂停；卸载时销毁观察器、移除事件、清理 WebGL 资源。
- `dpr` 上限 1.5；不参与 LCP（首页 LCP 是 Hero 影片或 `p.hero__display`）。
- 统一使用 GSAP ticker（Lenis `autoRaf: false`），没有额外自建 `requestAnimationFrame` 循环。

## 3. 滚动监听

- 全站没有 `window.addEventListener('scroll', …)`。
- 原生的页面滚动由 Lenis 统一驱动并接入 GSAP ticker；所有滚动效果经 ScrollTrigger 完成：入场 reveal、案例图片 3.2% parallax、`.showcase` 长轨道的卡片状态。`ScrollTrigger.refresh()` 只在首屏/媒体完成后触发，不监听 scroll。
- `WorkShowcase` 的 React `setState` 只在当前卡片的索引变化时触发，不在每一帧 setState；每帧只做 `gsap.set` 变换。
- 锚点导航、返回卡片滚动走 Lenis 的 `scrollTo`，并在滚动前调用 `lenis.resize()`，避免 SPA 页面切换时使用旧页面高度。

## 4. GSAP 动画

- 全局只有一套 ticker：Lenis 接入 `gsap.ticker`；没有并行 `rAF`。
- 所有入场/视差/转场只动 `transform`、`opacity`、`clip-path`；不改 width/height/top/left。
- 首页开场：影片裁切 + 缩放、`Portfolio` 遮罩揭开、姓名逐字上移、集合标签与元信息入场；移动端静态首屏用 CSS keyframes 镜像同一套节奏。
- 滚动：英文大标题先以 clip/位移进入，卡片按组 stagger（0.09s），图片做 3.2% parallax（scrub 0.8）。ScrollTrigger 使用 `once` 的入场只执行一次。
- `prefers-reduced-motion` 下：关闭 Loader 动画、Grainient、showcase 滚动编排、parallax 和所有 reveal，内容全部直接可见；QA 结果为 `hiddenText: 0, moving: false`。
- 滚动 FPS：桌面 120、移动 120（QA 实测）；所有 5 个案例页 smoke 检查无横向溢出。
- 最新独立 critic 的动效评分为 8/10；该 pass 针对的是真实 Hero 视频替换前的一版。

## 5. 首屏加载

| 场景 | LCP | CLS | 说明 |
|---|---:|---:|---|
| 首页 · 桌面 | 924 ms | 0 | `video.hero__film`；Loader 约 1.70 s |
| 首页 · 移动（4x CPU / slow 4G） | 1668 ms | 0 | `p.hero__display`；静态 Hero 位于 React root 外，不加载 Hero 视频，只加载 18.3 KB 海报 |
| `/work/tuimen` · 桌面 | 688 ms | 0 | 成片播放器封面即 LCP；视频 `preload="none"` |
| `/work/tuimen` · 移动（4x CPU / slow 4G） | 2944 ms | 0.023 | `p.case__lead` / 视频；仍超过 2.5 s 目标 |
| `/nope` · 移动 | 约 3.2 s | 0.037 | 同 SPA 首帧限制 |

- 首屏关键资源：JS 155.4 KB gzip、CSS 18.0 KB gzip、字体约 404 KB；桌面端 Hero 视频在 Loader 结束后加载并播放，不阻塞 LCP；移动端从不请求 Hero 视频。
- 首页 0 控制台错误、0 失败请求、0 严重 axe 违规、0 小触控目标、skip link 为第一个焦点、0 不可见焦点、hover 无回退、无横向溢出。
- 案例页 `/work/tuimen` 最终完整 `shoot.mjs`（`.shots/case-final-r4`）：0 错误、0 小触控目标、0 axe 违规、0 不可见焦点、0 hover 无变化；桌面 LCP 688 ms、移动 LCP 2944 ms、桌面/移动 FPS 120 / 120；移动 LCP 仍高于预算。

### 仍在优化空间内的事项

1. **案例页移动 LCP（主要）**：首页使用了 root 外的静态 Hero，但案例页仍等 SPA 的 JS 首帧；建议下一阶段用 Vite SSR / 预渲染生成 `/work/:slug` 的静态首屏，或按路由注入静态骨架。
2. **字体 404 KB**：Noto Sans/Serif 已按用到的字符子集化，但中文仍是最大首屏资源；可进一步拆分常用/生僻字符集或首屏只保留关键子集。
3. **e-class 视频 17.3 MB**：源是 960×544 录屏；按需加载，不影响首屏。若需要，可进一步降到 CRF 31 / 960 宽以换取更小体积。
4. **自动审计 4 个 WARN**：缺 canonical、raw HTML 可读文本仅 26 词、缺 sitemap（三者都因尚无正式域名/SPA 输出）、字体大小提示；`audit.mjs` 报告 0 FAIL。

## 交付验证

- `tsc -b`：0；`pnpm build`：通过（`index-iiFO9_KI.css` 97.70 KB / gzip 18.02 KB，`index-DbDoDS2M.js` 467.79 KB / gzip 155.36 KB）。
- 最终首页 QA：`.shots/final-round4/report.json`；审计：`.shots/audit-final-round4.txt`（0 FAIL / 4 WARN，heaviest ~591 KB）。
- 返回来源卡片测试：从震波沙场返回后 URL `/?work=shockwave#work`、active 卡片为“震波沙场”、无 console 错误。
- 全部 5 个案例页与 404 的 smoke 在 `.shots/motion-case`；最终案例页 `/work/tuimen` 回归在 `.shots/case-final-r4`，结构（视频前置、无 `.case__cover`、固定返回、footer 项目元信息）已复核。
