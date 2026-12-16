# 孙健翔作品集 / DESIGN.md

## Brief

- **Subject:** 孙健翔，广州美术学院智能工程与创意设计专业 2025 级本科生，求职 AIGC 视觉设计 / AI 广告创意实习生。
- **Audience:** 广告公司创意总监、AIGC 视觉团队负责人、品牌内容负责人。
- **Job:** 在 3 秒内让人记住“能把 AI 分镜推到成片的人”，并在两个滚动屏幕内愿意打开一个项目。
- **Language:** 简体中文为主；英文大标题承担主要版式角色，与真实数据共同构成编辑感。
- **Constraints:** React + Vite；PC 版心约 1700px；暗色、高级、克制、有科技感；首页必须包含全屏视频 Hero、经历、精选项目、优势、全屏联系收尾。
- **Assumptions:**
  - 成片与图片素材由 owner 提供并已接入：推门、震波沙场、校易班、空间与场域、金融反诈使用真实成片，GROOVE 海报与淘宝方向板入画廊。金融反诈成片路径为 `C:\Users\笋尖香\Downloads\201531489f2d7fdcf6172cee63e7e511.mp4`（1'49"），已转为 `/media/video/antifraud.mp4` 并从成片截帧生成封面与画廊。
  - 校易班视频文件实测 2'49"（源文件 960×544 录屏），界面中的时长与能力卡已统一改为 2'49"。
  - 简历中的手机号、邮箱直接公开；未提供个人网站域名，`VITE_SITE_URL` 作为部署时配置项。
  - 未提供奖项、客户 logo 与额外数据，全部不编造。

## Concept

### Three candidates

| # | Concept | Territory | Signature | Originality | Fit | Feasible | Portability (lower is better) |
|---|---|---|---|---|---|---|---|
| A | **九格归一**：作品集是一次从九宫格到成片的定帧过程 | AI 广告制作流程本身 | 加载页九格选中一帧，选中帧展开为整屏，接入 Hero 视频 | 4 | 5 | 4 | 2 |
| B | **推门**：每个项目是一扇半开的门 | 旗舰项目《推门》 | 门缝光打开项目卡片，进入案例页 | 4 | 4 | 4 | 3 |
| C | **同频**：把项目当作频段，滚动调频 | 《震波沙场》的震动与《推门》的“同频” | 光标与滚动在蓝色沙面上触发同心波纹 | 4 | 4 | 3 | 3 |

Pick **A 九格归一** because it is the director's actual working method (九宫格生成、单格高清、逐镜视频), it explains the uneven output of AI generation without asking for attention, and it turns every layout decision into the same rule: 9 candidates, 1 selected frame. Score 4/5/4/2.

### Concept Card

```
Idea:        AI 广告的日常，是从九个候选里选出一帧，再把它推到成片。这个作品集按照同一套动作组织。
Metaphor:    九格的接触印样 / 摄影印相 contact sheet changing into one final frame.
Signature:   Loader: nine dimmed tiles, selected center frame expands via clip-path into full screen, handing off to the Hero film; card hover reveals the blue selection bracket.
Emotion:    安静、精确、正在工作，而不是在展示“AI 感”。
Motion verb: 定帧 (lock / resolve). Small elements settle with power3.out; images resolve from clipped to full; nothing bounces.
Screenshot:  Full-bleed dark film with the oversized italic “Portfolio” on the left, the vertical serif name “孙健翔” on the right, school and major in a compact line at top left, and a single outlined CTA at bottom left; after the first screen the nav becomes a glass capsule.
```

## Art direction

- **Palette**
  - Ground `#07080A` (ink black)
  - Surface `#0C0E12` (raised card)
  - Paper `#EDEAE2` (warm white ink)
  - Muted `#9699A0` (secondary copy, AA on ground)
  - Line `rgba(237, 234, 226, 0.14)`
  - Accent `#1F2DFF` (Klein blue, taken from 《震波沙场》)
  - Accent soft `#B9BEFF` (focus + small labels on dark)
- **Type**
  - Display: Instrument Serif (400 / italic) for the oversized English titles (`Portfolio`, `About me`, `Selected Works`, `Capabilities`, case film titles and section labels); its contrast against the compact Chinese copy is the editorial signature.
  - Chinese display: Noto Serif SC (600) for the vertical hero name, Chinese section subheads, project titles and the THANK YOU interface copy; Noto Sans SC (500) for the condensed strength card headings.
  - Body and UI: Noto Sans SC (subset, 400 / 500 / 700) for Chinese and Latin.
  - Technical labels: JetBrains Mono (400 / 500), 11–13px, tracked +0.04em to +0.08em.
  - Scale: hero name `clamp(54px, 5.6vw, 108px)` vertical (mobile `58–82px`), section display `clamp(40px, 6vw, 96px)`, body 16–18px / 1.65.
- **Grid & rhythm**
  - 12 columns, gutter `clamp(16px, 1.7vw, 32px)`, page inset `clamp(20px, 3vw, 56px)`, shell max 1700px.
  - Hero is a full-bleed 100svh film with content aligned to the 1700px center measure: identity copy top-left, vertical name right, CTA bottom-left, folio bottom-right; About, Work and Strengths sit over one sticky Grainient field; Work is a 500svh sticky three-column scroll showcase (large index and project copy left, 3D card deck center, metadata right) on desktop and an editorial list on compact/reduced-motion; Strengths is a 3×2 data-card grid; Contact is a full-viewport near-black THANK YOU field with a faint blue haze. After ~0.92 viewport height the navigation becomes a fixed floating frosted-glass capsule (top 12px, 64px tall, 16px radius, blur 24px) and stays visible.
- **Shape:** 0 radius everywhere (film gate). The only circles are the brand’s 9-grid dots and the small status dots beside labels.
- **Motion:** GSAP + Lenis. Opening choreography on desktop: film clip/scale (1.9s / 3.1s), display title mask slide (1.55s), character mask reveal (1.25s, 110ms stagger), collection clip and metadata rise. Scroll reveals: English display titles slide up through a clip mask (1.4s), grouped cards stagger at 90ms over 1.15s, media resolves through a clip (1.3s) and images run a restrained 3.2% parallax. Easing family `power3.out` / `expo.out` / `power2.inOut`; nothing bounces. One scroll clock through GSAP ticker. Mobile boot hero mirrors the opening in CSS keyframes; reduced motion removes all of it.
- **Idle state:** On desktop the hero film runs and the Grainient WebGL field keeps flowing behind About through Strengths; mobile shows a static portrait crop; the case video only plays when the visitor presses play, and case pages are deliberately still at rest apart from staged entrances. All continuous motion stops under reduced motion. The quiet contact field is a deliberate still closer.
- **Frame marker:** Four blue corner brackets, used once per composition to select one cell of a 3×3 grid. Never decoration without a frame.
- **Accessibility:** Native cursor; reduced motion renders static poster instead of video, skips loader and scrubs, disables smooth scroll; focus-visible outline in accent-soft / paper; skip link; semantic h1 per page.

## Composition plan

### Hero (full-bleed film, 100svh)

```
┌──────────────────────── full-bleed film ─────────────────────────┐
│ [logo 孙健翔]              关于  作品  优势  联系          [联系我 ↗] │
│                                                                  │
│ PORTFOLIO / GUANGZHOU                            孙              │
│ 广州美术学院 · 智能工程与创意设计 · 2025 级本科   健   FOLIO      │
│                                                  翔   作品集       │
│                                                                  │
│ [一起聊一个项目 ↗]              向下              SUN JIANXIANG    │
│                                                   FOLIO / 2026    │
└──────────────────────────────────────────────────────────────────┘
```

On ≤900px the hero is kept in the HTML document outside the React root so its poster and name paint before JS; React skips the hero there. The mobile poster is a 9:19 crop of the desktop poster focused on the selected door frame. Desktop film uses `/media/hero-reel.mp4`; reduced motion uses `/media/hero-poster.webp`. No job title and no availability wording appear in the hero.

### About

```
About me ✳                                       广州美术学院
────────────────────────────────────  智能工程与创意设计 / 2025 级本科
Profile     毕业院校 / 方向 / 所在地 / 联系方式      ┌──────────────┐
个人简介    我是孙健翔……                           │ portrait-life │
Experience  01 AI 广告短片        2 支成片          │  SJX / 2026   │
经历        02 校易班 · 影视部部长 15 场 / 10 人     └──────────────┘
            03 校园宣传片与活动影像 30 人 / 1 天采集   孙健翔  广州，2026
“我相信视觉不是把信息变好看，而是把信息变得能被记住。”
02 AI 广告成片 | 3000 单条最高播放 | 15 场影像统筹 | 10 人团队
```

### Work

```
02 / 精选项目 / SELECTED WORK              SCROLL TO ADVANCE · 01 / 05
Selected Works
五次，从模糊到定帧。

01 / 05              ┌──────────────────────────────┐      YEAR    2026.12
                     │   3D card deck, 5 covers     │      FORMAT  1'19"
推门                  │   active card front,         │      ROLE    全案策划 / 分镜脚本 / AI 视频制作
PUSH THE DOOR        │   上一张/下一张 rotateX,     │      FRAME   概念设定帧 / CONCEPT FRAME
summary              │   2 张上下叠放 + 2 张更远     │
roles                └──────────────────────────────┘      FROM CONCEPT TO FINAL FRAME (vertical)
查看完整项目 →
[━━━━━━━━━━ progress bar ━━━━━━━━━━]
```

The section track is 500svh so one viewport of scrolling resolves one project. Cards do not auto-rotate; scroll drives a single active index. On ≤900px and reduced motion, the same projects render as the semantic `.work__list` of `ProjectCard`s.

### Strengths

```
03 能力 / CAPABILITIES
Capabilities
把关键的事，做成标准。                         成片、视觉、节奏、交付、传播与协作；
                                              每一条都落在具体数字上。
┌ FILM    AI 广告成片       02 支成片 / 1'19" · 0'35" / 03 款 AI 工具 ┐
├ VISION  视觉设计与品牌表达  04 个意象 / 03 轮 / 18 格                 ┤
├ RHYTHM  镜头节奏与规范控制  1.67s / 01 个硬切点 / 06 段音效           ┤
├ DELIVERY 效率与稳定交付     3 h / 39s / 4 天                          ┤
├ REACH   成片传播效果        3000 / 852 / 97                           ┤
├ TEAM    组织与工具          15 场 / 10 人 / 120 名新生                ┤
└───────────────────────────────────────────────────────────────────────┘
TOOLS  Nano Banana Pro / 即梦 Seedance / Premiere Pro / 剪映 / Figma
```

### Contact (100svh, near-black field, THANK YOU)

```
04 联系 / CONTACT                                ● NOW / 广东广州
                                    ✳
                                THANK YOU
──────────────────────────────────────────────────────────────
CONTACT                             DONE              BASED
3227693354@qq.com ↗                               广东广州
+86 13544582318                                   广州美术学院
──────────────────────────────────────────────────────────────
© 2026 孙健翔       SUN JIANXIANG / AIGC VISUAL DESIGN   回到顶部 ↑
```

### Case study

```
[fixed header: ← 返回作品             导航             联系我 ↗]
F 01 / 2026.12
PUSH THE DOOR
推门
[16:9 lead film player, preload=none — 完整成片 here, no separate still cover]
命题 | lead + body
Process / 怎么做，才留下这一帧。 [staggered cards]
Specs / 成片规格。 [spec grid + cut-point ruler]
Stills / 从画面里，看做法。 [two gallery images]
Results / 能数得清的结果。 [outcome metrics]
[下一帧：震波沙场 →]
一起做下一帧 ↗                              PROJECT F01 / 2026.12
```

### 404

```
九格里，这一帧是空的。
这一页没有画面，但还有五个项目在等你。
[回到首页] [查看作品]
```

## Genericness test

If a generic model were given the same prompt it would return: a centered hero over a purple-blue gradient, generic pill buttons, three identical feature cards, a grid of six equal project tiles, Inter plus a serif italic accent, and placeholder Latin lorem copy. This site instead uses a full-bleed film opened by the name set vertically in Chinese serif, a 1700px editorial grid, real stills cut from supplied films, a 3×2 data-backed capability grid, a static near-black THANK YOU closer, and a loader that actually resolves from nine frames to one. The frosted nav was explicitly requested; it is a single pill that appears only after the hero. The “selected frame” motif is the only repeated ornament and it encodes the concept.

## Placeholders to replace

- Hero film is now the owner-supplied `D:\作品集\hero\12月16日.mp4` (64.3 s), transcoded to 1600×666 / 6.69 MB H.264 with no audio track. Its bottom subtitle zone is cropped and top/bottom veils hide baked-in titles; `public/media/hero-reel.mp4`, `hero-poster.webp` (40.6 KB) and `hero-poster-mobile.webp` (18.3 KB) mirror that treatment. If the reel is recut, regenerate all three and keep the boot hero copy in `index.html` in sync with `Hero.tsx`.
- Project covers/galleries under `public/media/work/` are real stills cut from the supplied finished films and art boards. The financial-fraud cover and gallery are cut from the supplied 1'49" film; the e-class source is a 960×544 screen recording, so its cover is a crop bounded by the original resolution.
- The e-class film is a 960×544 screen-capture source and measured 2'49"; the UI, about experience line and capability card now use 2'49". Its 16.5 MB file only downloads when the visitor presses play.
- `public/media/portrait-life.webp` is the owner-provided photo; `portrait.webp` is the older resume-ID version kept as fallback.
- `VITE_SITE_URL` is unset by default; set it before deploying for absolute canonical/OG URLs.
- Project outcome metrics and role wording come from the supplied resume only. No extra awards, clients or numbers were invented.

## QA log

Production build checked on 2026-12-15 with the awwwards `shoot.mjs` / `audit.mjs` against `vite preview` on `http://127.0.0.1:4173`, Chromium, mobile pass throttled at 4x CPU and slow 4G (390 × 844). Final home regression evidence: `.shots/final-v3/` (`report.json`, desktop/mobile/hover/keyboard/reduced shots); audit: `.shots/audit-final.txt`.

Motion / English-display revision checked on 2026-12-16: home evidence `.shots/motion-home2/`, audit `.shots/audit-motion.txt`. The final pass after the real Hero reel, caption crop, fixed return-to-card target and compact case layout: `.shots/final-round4/` (home), `.shots/case-final-r4/` (case), `.shots/audit-final-round4.txt`; the measured performance review lives in `PERFORMANCE.md`.

### Home (`/`)

- Desktop LCP 924 ms (`video.hero__film`), CLS 0, load 786 ms, loader 1701 ms, scroll FPS 120; idle motion is found at the top from the playing film and the Grainient flow below the hero. Mobile LCP 1668 ms (`p.hero__display`), CLS 0, settled 5.78 s, scroll FPS 120.
- The mobile hero is a static section outside the React root in `index.html`, kept mounted so its 18 KB portrait poster and static name stay the painted LCP; React skips the Hero at ≤900 px. The desktop boot hero is hidden with `html .boot-hero`, leaving the React video hero. The hero name is now an actual `<h1>` on both sides (one h1 per page). The desktop Hero film is the owner-supplied showreel, transcoded from 87.8 MB to 6.7 MB, cropped to 1600×666 to drop the baked subtitle zone, and played muted with `preload="none"`; top/bottom veils cover remaining baked title graphics.
- Console errors 0, failed requests 0, horizontal overflow false, small tap targets 0 on desktop and mobile. The work showcase keeps all card/info links mounted for stable focus and hover behaviour; non-active cards are `tabIndex=-1` / `aria-hidden`, links are at least 28 px tall, and card rotation is capped so even foreshortened frames keep targets above 24 px. Keyboard focus into any reveal group resolves that group immediately, so no focus stop lands on a still-hidden card.
- axe: 0 serious, 0 critical, 0 violations; the 67 “contrast needs review” items are axe's manual checks for text over the video/gradient and blend-mode layers, spot-checked for legibility in the hero, about, Grainient-backed sections and contact screenshots.
- Keyboard: skip link is the first stop, 0 invisible focus stops, 0 missing visible focus styles. Opening choreography on desktop: clipped film scale, masked display headline, per-character name reveal, collection clip and metadata rise; mobile boot mirrors it in CSS keyframes and the scroll system uses clip reveals, staggered cards and 3.2% image parallax. Every reveal is removed under reduced motion.
- Hover: `noHoverChange` 0, `colorOnly` 0, `covered` 0; all seven hover targets respond with movement (including 查看完整项目, project card, brand, scroll hint, CTA, email, back-to-top); desktop scroll FPS 120, mobile scroll FPS 120; `idleMotion: true` from the hero film and Grainient flow. The fixed glass header appears after ~0.92 viewport height; at the top of the page it is the transparent header sitting over the film.
- Reduced motion: hidden text 0, moving false.

### Case studies (`/work/:slug`)

The five redesigned case pages (`tuimen`, `shockwave`, `antifraud`, `e-class`, `space-field`) were checked after adding the film player and gallery: all routes return 200, video sources resolve, all five have a 16:9 lead film and two gallery images, and a Chromium smoke pass reported no console errors, no overflow, one `<h1>` per page, and the glass header working at the top. The screenshots of the film player and gallery are in `.shots/new2/`. Earlier full `shoot.mjs` passes on `/work/tuimen` (`.shots/case-final`, `.shots/motion-case`) established 0 console errors, 0 failed requests, 0 overflow, 0 small targets, skip link first, 0 invisible focus, 0 axe violations, 0 hover regressions, reduced-motion clean, desktop scroll FPS 120, mobile scroll FPS 119–120.

Final compact-case pass (`/work/tuimen`, `.shots/case-final-r4/`, 2026-12-16): 0 console errors, 0 failed requests, 0 overflow, 0 small targets, skip link first, 0 invisible focus, 0 hover regressions, 0 axe violations, reduced-motion hidden text 0; desktop LCP 688 ms, mobile LCP 2944 ms, CLS 0.023, FPS 120 / 120. The cover still was removed; the 16:9 lead film now sits directly under the project title, followed by Process / Specs / Stills / Results. The English display project title, four English section headings, project-meta footer and the fixed “← 返回作品” control were verified. Return-to-card smoke: entering `/work/shockwave?from=shockwave` from the showcase and using “返回作品” lands on `/?work=shockwave#work` with the active card restored to 震波沙场 (no console errors); direct load of `/?work=e-class#work` also restores the 校易班 card after the loader.

Keyboard note from that pass: Chromium keeps the native `<video controls>` element as `document.activeElement` while Tab moves through its shadow-DOM controls (7 stops), so the automated detector repeats the same label; a direct traversal shows focus then leaves to the next-project link, and playback was verified (readyState 4, `currentTime` advancing, duration 79.5 s). The console `ERR_ABORTED` for `tuimen.mp4` is the browser cancelling a range request, not a failed film. The video keeps native controls for standard keyboard operation.

Formal performance numbers for the other case pages are from the earlier production pass and remain the expected range: 0 console errors, 0 failed requests, no horizontal overflow, 0 small tap targets at 390 px, 0 serious axe violations, skip link first, no invisible focus, all hover targets answer with movement, reduced-motion hidden text 0, desktop scroll FPS 120, mobile scroll FPS 112–118. Desktop LCP 1.0–1.5 s.

Known constraint: throttled mobile LCP is still about 2.9–3.5 s on case pages (`/work/tuimen` measured 2.94 s in the final pass; earlier 3.52 s). The production SPA paints these pages only after JS; the inline static boot is applied to `/` only. This is the next concrete performance item if the case pages need to meet the same mobile budget as the home page. Full measurements and optimizations are in `PERFORMANCE.md`.

### 404

Route and screenshot check after the redesign: `/nope` returns HTTP 404, the glass header and skip link still render. The earlier formal pass reported 0 console errors, 0 overflow, 0 serious axe violations, skip link first, all hover targets move, desktop FPS 120. Mobile throttled LCP is 3.2 s, CLS 0.037 (same SPA-render constraint as case pages).

### Audit

`audit.mjs`: 0 FAIL, 4 WARN — no canonical link (no production domain configured; `VITE_SITE_URL` enables it), thin raw-html text (26 visible words; the static home only carries the boot hero), no sitemap (no domain), fonts 404 KB. Heaviest page ~591 KB: HTML 2 KB, JS 150 KB gzip, CSS 18 KB gzip, fonts 404 KB, images 18 KB. Full output: `.shots/audit-final-round4.txt`.

### Critic

Motion revision pass (2026-12-16, fresh independent critic reading only `.shots/motion-home2`, `.shots/motion-case`, `.shots/motion/open-*` and `.shots/audit-motion.txt`): Design **8**, Usability **7**, Creativity **8**, Content **8**, weighted **7.7 / 10**. Developer areas: Semantics/SEO **7**, Animations/Transitions **8**, Accessibility **7**, WPO **7**, Responsive **8**, Markup/Metadata **8**. It read the site as "a film editor's contact sheet: nine candidate frames, one selected", named the pinned work stack and the nine-grid-to-404 system as the strongest work, and confirmed the client requirements (name-led minimal hero with no job title/availability, English display titles on every page, fixed back control, project-meta footer, six data-backed capabilities, THANK YOU end card) are visibly met.

Its ranked fixes and the response: (1) case-page video keyboard stops were flagged as `noVisibleFocus` / `stuck`; direct traversal shows the native video's shadow controls take 7 Tab stops and then focus exits to the next-project link, and playback was verified (readyState 4, currentTime advances); the `ERR_ABORTED` request is a benign range-request cancel, so the native controls stay for standard keyboard support. (2) Case mobile LCP 3.52 s remains the known SPA limit. (3) The copy "五个项目，按完成时间排列" contradicted the project dates and is now "五个项目，五套约束". (4) 404 / Process two-character widows were softened with `text-wrap: pretty`. (5) Canonical, sitemap, first-pass HTML word count and 404 KB fonts remain deployment/content items (no production domain is configured and CJK fonts are subset to used glyphs). This 7.7 pass predates the final real-reel swap, caption crop, return-to-card fix and compact case layout; no fresh critic pass has been run on that final state.

Previous critic pass (before the motion revision, reviewed `.shots/redesign-final`, `.shots/new2`, `report.json` and `audit-redesign.txt`): Design **7.0**, Usability **7.0**, Creativity **7.0**, Content **7.5**, weighted **7.1 / 10**. Developer areas: Semantics/SEO **7.0**, Animations/Transitions **7.0**, Accessibility **8.0**, WPO **8.5**, Responsive **8.5**, Markup/Meta **8.5**.

It read the concept as “select one frame from nine; five projects move from blur to a fixed frame” and named the stacked showcase frame (`d-03-scroll`) the strongest image. Its main notes were: the hero film is too dark (desktop mean luminance 20/255), there is no role or internship status in the hero, the case-page video controls cover in-film subtitles on mobile, the work area repeated “02 / SELECTED WORK”, the page transition showed no intermediate frame in the two transition captures, and THANK YOU reads generic.

Response at that pass: the user explicitly asked to remove job-title and availability/onboarding wording from the hero and to use a THANK YOU ending, so those requests were not reversed; the hero film and veil were lightened, the duplicate work eyebrow became `PROJECT INDEX / 2025-2026`, and the nav hover was extended to every link. Since then the financial-fraud real video, case film players and galleries, instrument-serif English titles and the full opening/scroll motion pass were added. Still open: replace the generated hero film with a real Showreel, case-page mobile LCP (3.2–4.3 s), a carried home-to-case transition and deployment SEO (canonical / sitemap).

Previous passes, kept for history: after the Grainient / showcase / glass-header pass the same brief scored **7.9 / 10** (Design 8.0, Usability 7.9, Creativity 7.7, Content 8.0; developer 7.5–8.0), and after the first name-led hero it scored **7.6 / 10**. The first critic highlighted concept clarity; later passes pushed on real film stills, exposure, hover subtlety and the SPA-only case pages, most of which drove the current data-backed About/Strengths/Contact and real-video changes.
