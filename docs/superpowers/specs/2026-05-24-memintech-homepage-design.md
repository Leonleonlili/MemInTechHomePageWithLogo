# MemInTech Homepage Design

Date: 2026-05-24

## Goal

Build a high-end static homepage for MemInTech / 梦忆科技 that can later be deployed to `memintech.online`.

The homepage should position the company as:

- 中文: 梦忆科技 MemInTech，未来存算一体的核心引领者
- English: MemInTech, A Core Leader in Future Compute-in-Memory

The primary audience is investors and strategic partners. The site should establish technical credibility, strategic value, and a serious hard-tech brand image.

## Implementation Approach

Use Vite + React for the first version of the static site.

Reasons:

- Supports a polished interactive homepage without heavy framework overhead.
- Makes bilingual content, navigation dropdowns, and reusable sections straightforward.
- Produces static build output that is easy to deploy to common hosting platforms.
- Leaves room to expand into additional pages later.

## Visual Direction

Use an industrial cinematic hard-tech style inspired by the structure and tone of Houmo AI's official site, without copying its brand assets, copy, or proprietary visuals.

The visual language should include:

- Dark full-screen hero section.
- Chip, wafer, circuit, and compute architecture inspired visuals.
- Restrained motion and hover effects.
- High contrast typography.
- Minimal decorative clutter.
- Investor-grade information density.

The design should feel more like a semiconductor and AI computing company than a generic SaaS landing page.

## Information Architecture

The navigation should follow the same column structure as Houmo AI:

- 首页
- 核心技术
- 核心产品
- 应用领域
- 新闻中心
- 下载中心
- 关于我们
- 加入我们
- EN / 中文 language switch

The first version can be a single-page site with anchor-based navigation. Dropdowns can be included where useful, but they should not imply unconfirmed details.

## Language

Provide Chinese and English content in the first version.

The header language control should switch visible page copy between Chinese and English. The initial default should be Chinese.

## Homepage Sections

### 1. Hero

Purpose: establish the brand and category immediately.

Content:

- Brand: 梦忆科技 / MemInTech
- Positioning: 未来存算一体的核心引领者
- English positioning: A Core Leader in Future Compute-in-Memory
- Supporting copy should emphasize next-generation AI computing, energy efficiency, and compute-in-memory chip architecture.
- Include a strategic collaboration call to action without exposing unconfirmed contact details.

### 2. Core Technology

Purpose: explain the technical thesis at a high level.

Topics:

- 存算一体架构 / Compute-in-memory architecture
- 能效优化 / Energy efficiency optimization
- 软硬协同 / Hardware-software co-design

The copy should be credible and directional, but should not claim specific performance numbers, patents, tape-outs, customers, or funding unless provided later.

### 3. Core Products

Purpose: show that the company has a product platform direction.

Product categories:

- 存算一体 AI 芯片 / Compute-in-memory AI chips
- 开发板与模组 / Development boards and modules
- 软件工具链 / Software toolchain

These should be written as platform directions rather than verified commercial product releases.

### 4. Application Fields

Purpose: show market relevance and strategic landing scenarios.

Application areas:

- 智能安防 / Intelligent security
- 边缘 AI / Edge AI
- 具身智能 / Embodied intelligence

Use three focused cards or panels. Do not add extra scenarios just to fill layout space.

### 5. News Center

Purpose: make the site look structurally complete while avoiding fake factual claims.

Use three formal placeholder news items. Titles should be phrased as company updates or industry perspectives, not as fabricated real-world announcements.

Example types:

- Company perspective on compute-in-memory architecture.
- Technology note on energy-efficient AI inference.
- Partnership-oriented update placeholder.

### 6. Download Center

Purpose: provide a familiar investor and partner resource area.

Use placeholder resources:

- Compute-in-memory white paper
- Technology overview
- Product platform brief

Downloads can be disabled or marked as "coming soon" until real files exist.

### 7. About, Careers, And Collaboration

Purpose: cover basic corporate presence without overclaiming.

Content:

- About text focused on future intelligent computing infrastructure.
- Careers text can invite talent interested in chips, architecture, software toolchains, and AI computing.
- Business collaboration should use placeholder wording such as "商务合作请联系团队" and "Contact the team for strategic collaboration." Do not publish specific email, phone, or address yet.

### 8. Footer

Purpose: provide a complete ending and repeated navigation.

Footer should include:

- MemInTech / 梦忆科技 brand.
- Navigation links.
- Language switch.
- Collaboration placeholder copy.
- Copyright placeholder for 2026.

## Interaction Requirements

- Header remains usable on desktop and mobile.
- Mobile navigation should collapse into a menu.
- Language switching should update all visible primary copy.
- Anchor navigation should scroll to sections.
- Cards and calls to action should have restrained hover states.
- No user account, backend, CMS, or real form submission is needed for the first version.

## Content Safety

The first version must avoid unverified claims, including:

- Real customers or partners.
- Funding status.
- Patent counts.
- Chip performance numbers.
- Tape-out or mass production status.
- Office address, email, or phone.

All placeholder content should be professional and clearly suitable for later replacement with verified company information.

## Verification

Before calling the implementation complete:

- Install dependencies with npm if needed.
- Run the production build.
- Start a local development server.
- Verify the homepage in a browser.
- Check desktop and mobile layout.
- Confirm Chinese and English switching works.
- Confirm navigation anchors work.
- Confirm no text overlaps or obvious responsive layout issues.
