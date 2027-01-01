# QRACON 2026 官方網站

[![Deploy](https://github.com/QRACON-tw/2026/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/QRACON-tw/2026/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Astro 7](https://img.shields.io/badge/Astro-7-lightgrey.svg)](https://astro.build/)

QRACON（Quantum Revolution Assembly CONvention）學生量子電腦年會第四屆的官方網站。QRACON 其他網站與 repo 的對照見[下表](#qracon-網站一覽)。

## 線上網址與活動狀態

<https://qracon.entangletech.tw/2026/>

活動已於 2026-12-13 在中央研究院南部院區舉行完畢，網站保留作為紀錄。

### QRACON 網站一覽

| 網站 | 網址 | repo |
| --- | --- | --- |
| 根網域（最新年度官網） | <https://qracon.entangletech.tw/> | [QRACON-tw/qracon-tw.github.io](https://github.com/QRACON-tw/qracon-tw.github.io) |
| 2026 官網 | <https://qracon.entangletech.tw/2026/> | [QRACON-tw/2026](https://github.com/QRACON-tw/2026) |
| 量子塔羅 | <https://qracon.entangletech.tw/2026/tarot/> | [QRACON-tw/Qracon2026_Tarot](https://github.com/QRACON-tw/Qracon2026_Tarot) |
| 大地遊戲 | <https://qracon.entangletech.tw/2026/orienteering/> | [QRACON-tw/Qracon2026_Orienteering](https://github.com/QRACON-tw/Qracon2026_Orienteering) |
| 量子邏輯閘 | <https://qracon.entangletech.tw/2026/orienteering/games/logic-gates/> | [QRACON-tw/Qracon2026_QuantumGate](https://github.com/QRACON-tw/Qracon2026_QuantumGate) |
| 證明文件查證 | <https://qracon.entangletech.tw/verify/> | [QRACON-tw/qracon-tw.github.io](https://github.com/QRACON-tw/qracon-tw.github.io) |
| 2025 官網 | <https://qracon.entangletech.tw/2025/> | [QRACON-tw/2025](https://github.com/QRACON-tw/2025) |

## 內容

- 首頁：雙狹縫干涉場首屏、活動介紹、時刻表、票價、交通、合作單位。
- 議程（`/agenda/`）：時刻表、類型篩選、收藏（存在瀏覽器的 localStorage）、場次詳情頁。活動當天顯示進行中與下一場，其他日期可在網址加 `?now=HH:MM` 預覽。
- 會場交通（`/venue/`）：院區配置圖、場地一覽、交通方式、步行指引。
- 回顧（`/recap/`）：閉幕影片、現場照片、量子進程展海報。
- 關於、合作夥伴、籌備團隊、行為準則（`/about/`、`/partners/`、`/team/`、`/coc/`）。

## 技術

- [Astro](https://astro.build/) 7，靜態輸出
- TypeScript
- 原生 CSS 與 CSS 自訂屬性，跨頁轉場使用 View Transitions
- 手寫 WebGL2 fragment shader（[`src/scripts/interference.ts`](src/scripts/interference.ts)）。裝置偏好減少動態效果、處理器核心數 4 以下或開啟節省數據時不載入
- Astro Fonts API 載入 Noto Sans TC 與 Barlow Condensed

## 快速開始

需求：

- Node.js 22.12 以上（部署用的是 Node 24）
- pnpm，版本釘在 `package.json` 的 `packageManager`；還沒安裝 pnpm 的話，用 `corepack enable` 取得
- 建置時需要網路，字型從 Google Fonts 下載

repo 約 150 MB，主要是 `public/recap/` 的照片與影片。只要開發的話可以用淺層複製：

```sh
git clone --depth 1 https://github.com/QRACON-tw/2026.git
cd 2026
corepack enable
pnpm install
pnpm dev
```

開啟 <http://localhost:4321/2026/>。

## 指令

| 指令 | 用途 |
| --- | --- |
| `pnpm dev` | 啟動開發伺服器 |
| `pnpm check` | `astro check`，檢查 TypeScript 與 `.astro` 型別 |
| `pnpm build` | 靜態輸出到 `dist/` |
| `pnpm preview` | 預覽 `dist/` 的建置結果 |

`pnpm preview --background` 會讓預覽伺服器在背景執行；用 `pnpm astro preview status` 查看、`pnpm astro preview stop` 停止。

專案沒有測試框架與 linter。

## 環境變數

| 變數 | 預設 | 用途 |
| --- | --- | --- |
| `ASTRO_BASE_PATH` | `/2026` | 網站部署的 base path；根網域用 `/` |

以根路徑建置：

```powershell
# PowerShell
$env:ASTRO_BASE_PATH = "/"; pnpm build
Remove-Item Env:ASTRO_BASE_PATH
```

```sh
# bash
ASTRO_BASE_PATH=/ pnpm build
```

Windows 請用 PowerShell 的寫法；Git Bash 會把 `/` 轉成本機路徑，建置結果會錯。

## 專案結構

```text
.
├── .github/workflows/   部署
├── art/                 主視覺、圖示與議程的原始檔
├── docs/                規劃與開發文件
├── public/              原樣輸出的檔案（圖示、院區圖、回顧素材、合作單位標誌）
└── src/
    ├── assets/          經 Astro 處理的圖片（字標、躍貓、團隊頭像）
    ├── components/      元件（agenda/ 議程、hero/ 首屏）
    ├── data/            活動內容
    ├── layouts/         頁面骨架
    ├── pages/           路由
    ├── scripts/         瀏覽器端腳本
    ├── styles/          tokens.css（設計值）與 global.css
    ├── types/           型別
    └── utils/           網址、SEO、時間與時刻表計算
```

站內連結與 `public/` 的檔案路徑要經過 `sitePath()`（[`src/utils/paths.ts`](src/utils/paths.ts)）。寫死 `/images/...` 在根路徑正常，在 `/2026/` 底下會 404。

### 改內容去哪裡改

| 要改什麼 | 檔案 |
| --- | --- |
| 日期、場地、報名、聯絡信箱、社群連結 | `src/data/site.ts` |
| 議程場次 | `src/data/sessions.ts` |
| 講者名單 | `src/data/speakers.ts` |
| 場地與時刻表欄位順序 | `src/data/rooms.ts` |
| 場外活動 | `src/data/side-program.ts` |
| 票種與票價 | `src/data/tickets.ts` |
| 交通方式與地圖連結 | `src/data/transport.ts` |
| 主辦、協辦、合作夥伴 | `src/data/partners.ts`，標誌放 `public/images/partners/` |
| 籌備團隊 | `src/data/team.ts`，頭像放 `src/assets/team/<姓名>.jpg` |
| 導覽項目 | `src/data/nav.ts` |
| 會場頁的場地表與步行指引 | `src/pages/venue.astro` |
| 回顧頁的影片段落與文字 | `src/pages/recap.astro`；照片清單在 `src/data/recap-*.json` |

## 部署

網站部署在 GitHub Pages。[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) 一起建置本站、量子塔羅（`/2026/tarot/`）與大地遊戲（`/2026/orienteering/`），成為同一個 Pages artifact。

workflow 設定了三種觸發：push 到 `main`、每 15 分鐘排程（三個 repo 的 revision 有變才部署）、手動執行（`workflow_dispatch`）。但到 2026-12-23 為止的執行紀錄全部是手動觸發，所以合併後請到 [Actions](https://github.com/QRACON-tw/2026/actions/workflows/deploy-pages.yml) 確認；沒有自動開始就按 Run workflow。

根網域 <https://qracon.entangletech.tw/> 是同一份官網，由 [QRACON-tw/qracon-tw.github.io](https://github.com/QRACON-tw/qracon-tw.github.io) 的排程抓最新年度 repo 重建，實際約數小時跑一次；急著更新要到該 repo 手動執行。兩份網站的 canonical 網址都指向 `/2026/`。

## 文件

部分文件是活動前的規劃紀錄，與程式碼不一致時以程式碼為準。

| 文件 | 內容 |
| --- | --- |
| [docs/frontend-structure.md](docs/frontend-structure.md) | 前端程式碼導覽 |
| [docs/00-project-brief.md](docs/00-project-brief.md) | 專案簡報 |
| [docs/01-design-system.md](docs/01-design-system.md) | 設計系統 |
| [docs/02-information-architecture.md](docs/02-information-architecture.md) | 資訊架構 |
| [docs/03-tech-stack.md](docs/03-tech-stack.md) | 技術決策、部署與網域 |
| [docs/04-reference-sitcon2026.md](docs/04-reference-sitcon2026.md) | SITCON 2026 互動與技術參考 |
| [docs/05-open-questions.md](docs/05-open-questions.md) | 待決事項 |

## 參與貢獻

1. 先開 [issue](https://github.com/QRACON-tw/2026/issues) 說明要改什麼。
2. fork 或開分支後修改。
3. 送 PR 前確認 `pnpm build` 通過、`pnpm check` 沒有新增錯誤（`main` 目前有 3 個既有的型別錯誤，都在 `src/pages/recap.astro`）；改到畫面的話，在桌機（寬 1440）與手機（寬 375）都看過。
4. commit message 用英文的 [Conventional Commits](https://www.conventionalcommits.org/)。

送出 PR 代表你同意以 MIT 授權提供你的程式碼。請不要提交個人資料、金鑰，或沒有取得授權的圖片。

## 授權

除了下表列出的內容，本 repo 的原始碼與文件以 [MIT License](LICENSE) 授權。

| 不在 MIT 範圍內的內容 | 路徑 | 權利與使用方式 |
| --- | --- | --- |
| QRACON 名稱、字標、躍貓、主視覺與衍生圖（圖示、OG 圖、示意頭像） | `src/assets/brand/`、`art/`、`public/og-image.png`、`public/favicon.ico`、`public/favicon-96x96.png`、`public/apple-touch-icon.png`、`src/assets/team/qracon-placeholder-avatar.png` | 保留所有權利。fork 後請換成自己的識別 |
| 籌備團隊頭像 | `src/assets/team/*.jpg` | 保留所有權利，當事人另有肖像權 |
| 活動照片與影片 | `public/recap/`（`posters/` 除外） | 保留所有權利，當事人另有肖像權 |
| 量子進程展海報 | `public/recap/posters/` | 屬各海報作者與主辦單位 |
| 合作夥伴與單位標誌 | `public/images/partners/` | 屬各單位所有，只用於標示合作關係 |
| 講者提供的講題、摘要與簡介 | `src/data/`、`src/pages/recap.astro` 裡的相關文字 | 屬各作者所有 |
| 議程圖 | `public/2026_QRACON_Agenda.jpg` | 保留所有權利，使用前請先聯絡主辦 |
| 院區配置圖與重繪圖 | `public/images/south-campus-layout.webp`、`public/images/south-campus-map-redrawn.webp` | 依下方「院區圖素材」說明 |
| 院區步行指引圖 | `public/images/south-campus-walking-guide.png` | 沒有來源紀錄；保留所有權利，使用前請先聯絡主辦 |

除了院區圖依其宣告使用，想使用表中的內容請先取得權利人同意；不確定要找誰，可以來信詢問。

第三方元件照原授權：

- Noto Sans TC 與 Barlow Condensed：SIL Open Font License 1.1。字型檔不在 repo，建置時下載；授權檔見 Google Fonts 的 [notosanstc](https://github.com/google/fonts/blob/main/ofl/notosanstc/OFL.txt) 與 [barlowcondensed](https://github.com/google/fonts/blob/main/ofl/barlowcondensed/OFL.txt)。
- npm 套件：各依其授權，授權檔在安裝後的套件目錄內。

### 院區圖素材

`public/images/south-campus-layout.webp` 為中央研究院南院服務處提供的院區配置圖；`public/images/south-campus-map-redrawn.webp` 是參照該圖製作的示意重繪，已轉為灰階以符合全站無色相的視覺規範。素材依[南院服務處政府網站資料開放宣告](https://dscs.sinica.edu.tw/declaration)使用，來源資訊保留於此專案文件。

## 致謝與聯絡

- [SITCON 2026](https://github.com/sitcon-tw/2026)：互動模式、技術實作與頁面結構的參考。
- [QRACON 2025 網站](https://github.com/QRACON-2025-webpage/QRACON_2025_website)：內容與文案參考。
- 中央研究院南院服務處：院區配置圖。
- [貢獻者](https://github.com/QRACON-tw/2026/graphs/contributors)

主辦：[EntangleTech 前瞻量子教育平台](https://entangletech.tw/)\
聯絡信箱：<sqcs12345@gmail.com>
