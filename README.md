# 🌌 鄭弘翊 — 個人網頁 (Personal Website)

> **循此苦旅，終抵群星。**
> _Per aspera ad astra._

一個以深色星空為主題的單頁式個人網頁，展現現代感的視覺設計與動態互動效果。

---

## 📸 預覽

開啟 `index.html` 即可在瀏覽器中瀏覽。頁面呈現一張置中的玻璃態卡片，背景為即時渲染的星空粒子動畫。

---

## 🗂️ 專案結構

```
DIY1_Antigravity_and_github/
├── index.html            # 主頁面 (HTML 結構 + SEO meta 標籤)
├── style.css             # 樣式表 (深色主題 + 動畫 + 響應式設計)
├── script.js             # 互動邏輯 (星空背景 + 打字機 + 時鐘)
├── undertaker4141.jpg    # 個人頭像
└── README.md             # 本說明文件
```

---

## ✨ 功能與特色

### 🎨 視覺設計

| 項目         | 說明                                                                                                                                                                                      |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **配色方案** | 深色模式 (Dark Mode)，以 `#0a0e1a` 深藍黑色為基底                                                                                                                                         |
| **強調色**   | 藍紫色漸層 (`#6c8cff` → `#a78bfa`) + 紅色點綴 (`#e74c5e`)                                                                                                                                 |
| **卡片風格** | Glassmorphism 玻璃擬態，搭配 `backdrop-filter: blur(20px)`                                                                                                                                |
| **字體**     | [Inter](https://fonts.google.com/specimen/Inter)、[JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)、[Noto Sans TC](https://fonts.google.com/noto/specimen/Noto+Sans+TC) |
| **響應式**   | 支援桌面、平板、手機三種斷點 (`640px`、`380px`)                                                                                                                                           |

### 🌠 動態效果

- **星空粒子背景** — 使用 HTML5 Canvas API 即時繪製 200 顆閃爍星星，搭配隨機生成的流星與星雲光暈
- **打字機動畫** — 中文姓名「鄭弘翊」逐字打出，附帶閃爍游標，完成後游標自動淡出
- **發光邊框** — 卡片外框以藍紫紅漸層呈現，配合 4 秒週期的呼吸脈動動畫
- **卡片浮現** — 頁面載入時卡片由下方滑入並放大至正常大小
- **時鐘冒號閃爍** — 時間顯示中的冒號以 1 秒週期閃爍
- **按鈕互動** — 滑鼠懸停時按鈕上浮 2px 並發出藍色光暈

### ⏰ 即時時鐘

- 每秒動態更新，顯示格式為 `HH:MM:SS`
- 下方附帶完整日期與星期：`YYYY / MM / DD — 週X`
- 使用等寬字體 (JetBrains Mono) 確保數字切換時不會產生版面跳動

### 🔗 社群連結

- **GitHub** — 連結至 [github.com/undertaker4141](https://github.com/undertaker4141)
- **Blog** — 連結至 [blog.lycosilico.com](https://blog.lycosilico.com/)

---

## 🛠️ 技術細節

### `index.html`

- 語言設定為 `zh-TW`（繁體中文）
- 包含 Open Graph meta 標籤，優化社群媒體分享預覽
- 使用語義化 HTML5 結構：`<main>`、`<footer>`、`<canvas>`
- Google Fonts 透過 `preconnect` 預連線加速載入

### `style.css`

- **CSS 變數系統 (Design Tokens)** — 色票、字體、圓角、動畫曲線皆統一定義於 `:root`
- **CSS Reset** — 全域 `box-sizing: border-box` + margin/padding 歸零
- **Glassmorphism 實作** — 結合 `backdrop-filter`、半透明背景、內陰影與外陰影
- **Glow Border 技巧** — 使用 `::before` 偽元素 + `mask-composite: exclude` 實現漸層邊框
- **4 組 Keyframe 動畫**：
  - `borderGlow` — 邊框呼吸脈動
  - `cardFadeIn` — 卡片載入浮現
  - `blinkColon` — 時鐘冒號閃爍
  - `cursorBlink` — 打字機游標閃爍
- **響應式斷點** — `640px`（手機）與 `380px`（極小螢幕）

### `script.js`

三個 ES6 Class 各司其職：

#### `Starfield` — 星空粒子背景引擎

| 方法                    | 功能                                                                        |
| ----------------------- | --------------------------------------------------------------------------- |
| `constructor(canvasId)` | 初始化 Canvas、建立星星、啟動動畫迴圈、監聽視窗縮放                         |
| `resize()`              | 同步 Canvas 解析度至視窗大小                                                |
| `createStars()`         | 隨機生成 200 顆星星，各含位置、半徑、透明度、閃爍速度與相位                 |
| `spawnShootingStar()`   | 以 0.3% 機率每幀生成流星（含長度、速度、角度、衰減率）                      |
| `drawStars(time)`       | 根據 `performance.now()` 計算正弦閃爍，較亮星星附帶柔光光暈                 |
| `drawShootingStars()`   | 繪製流星尾跡（線性漸層），更新位置與透明度，移除消逝流星                    |
| `animate()`             | 主迴圈：繪製徑向漸層背景 → 星雲 → 星星 → 流星，`requestAnimationFrame` 驅動 |
| `drawNebula()`          | 在三個固定位置繪製半透明彩色光斑（藍、紫、紅）                              |

#### `Typewriter` — 打字機動畫

| 方法                                  | 功能                                                |
| ------------------------------------- | --------------------------------------------------- |
| `constructor(elementId, text, speed)` | 指定目標元素、文字內容與逐字速度（預設 150ms）      |
| `type()`                              | 遞迴呼叫自身逐字加入文字，完成後 1.5 秒自動淡出游標 |

#### `LiveClock` — 即時時鐘

| 方法                          | 功能                                                                   |
| ----------------------------- | ---------------------------------------------------------------------- |
| `constructor(timeId, dateId)` | 綁定時間與日期元素，立即更新一次並設定每秒 `setInterval`               |
| `update()`                    | 格式化 `HH:MM:SS`（含閃爍冒號 `<span>` 標籤）與 `YYYY / MM / DD — 週X` |

---

## 🚀 使用方式

### 方法一：直接開啟

直接在瀏覽器中開啟 `index.html` 即可。

### 方法二：本地伺服器

```bash
# 使用 Python 啟動本地伺服器
python -m http.server 8080

# 然後在瀏覽器中開啟
# http://localhost:8080
```

### 方法三：部署至 GitHub Pages

1. 將本專案推送至 GitHub Repository
2. 前往 **Settings → Pages**
3. 選擇 **Deploy from a branch** → `main` 分支
4. 網頁將自動部署至 `https://<username>.github.io/<repo-name>/`

---

## 🌐 瀏覽器相容性

| 瀏覽器       | 支援狀態    |
| ------------ | ----------- |
| Chrome 76+   | ✅ 完全支援 |
| Firefox 103+ | ✅ 完全支援 |
| Safari 15+   | ✅ 完全支援 |
| Edge 79+     | ✅ 完全支援 |

> **注意**：`backdrop-filter` 需要較新版本的瀏覽器支援。已加入 `-webkit-` 前綴以提升相容性。

---

## 📄 授權

© 2025 鄭弘翊 · Per aspera ad astra

---

## 💬 AI 聊天紀錄

本專案的開發過程中使用了 AI 輔助開發。完整的對話紀錄（包含需求討論、設計決策與程式碼生成過程）已整理於 [`chat_history.md`](chat_history.md)，歡迎參閱。
