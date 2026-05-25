 <img src="https://capsule-render.vercel.app/api?type=waving&color=302b63&height=200&section=header&text=🌙%20Sleep%20Improvement%20Guide&fontSize=40&fontColor=F5C518&animation=fadeIn&fontAlignY=38&desc=Sleep%20Better.%20Live%20Better.&descAlignY=55&descAlign=50" width="100%"/>



<br/>


![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=0f0c29)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white&labelColor=0f0c29)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white&labelColor=0f0c29)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white&labelColor=0f0c29)

<br/>

> **A fully interactive, browser-based sleep wellness web app.**
> No frameworks. No backend. Pure web magic. ✨

<br/>

---

</div>

## 🖼️ Preview

| 🌙 Dark Mode | ☀️ Light Mode |
|:---:|:---:|
| ![Dark](https://placehold.co/500x300/0f0c29/F5C518?text=Dark+Mode) | ![Light](https://placehold.co/500x300/f3f4f6/302b63?text=Light+Mode) |

---

## ✨ Features at a Glance

```
🎯 Sleep Score Calculator    →  Personalized quiz with scoring engine
📊 7-Day Sleep Tracker       →  Log sleep, view chart, track trends
🧘 Breathing Animator        →  Interactive Box Breathing visual guide
🃏 Myths vs Facts Cards      →  3D flip cards with sleep science
💡 Tip Library               →  8+ expert tips with category filters
🌗 Dark / Light Mode         →  Smooth theme toggle, localStorage saved
📱 Fully Responsive          →  Mobile, Tablet & Desktop optimized
⭐ Star Rating System        →  Rate your sleep quality (1–5 stars)
```

---

## 🚀 Getting Started

### Prerequisites

```bash
node -v    # v16 or higher required
npm -v     # comes with Node
```

### Installation

```bash
# 1️⃣  Clone the repository
git clone https://github.com/yourusername/sleep-improvement-guide.git

# 2️⃣  Navigate into project
cd sleep-improvement-guide

# 3️⃣  Install TypeScript compiler
npm install

# 4️⃣  Compile TypeScript → JavaScript
npx tsc

# 5️⃣  Open in your browser
open index.html
```

### Development (Watch Mode)

```bash
# Auto-recompile on every file save
npx tsc --watch
```

---

## 📁 Project Structure

```
sleep-improvement-guide/
│
├── 📄 index.html              ← Main entry point
├── 🎨 style.css               ← Global styles, themes, animations
│
├── 📂 src/
│   ├── 🟦 main.ts             ← App init, dark mode, scroll animations
│   ├── 🟦 quiz.ts             ← Sleep score calculator logic
│   ├── 🟦 tracker.ts          ← Sleep logger, chart, localStorage
│   └── 🟦 breathing.ts        ← Box breathing animator
│
├── 📂 dist/                   ← Compiled JS output (auto-generated)
│   ├── main.js
│   ├── quiz.js
│   ├── tracker.js
│   └── breathing.js
│
├── 📂 public/
│   ├── favicon.svg
│   └── icons.svg
│
├── ⚙️  tsconfig.json          ← TypeScript config
├── 📦 package.json
└── 📖 README.md               ← You are here!
```

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|:---:|:---:|:---|
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) | 5 | Semantic structure & accessibility |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) | 3 | Custom properties, grid/flex, animations |
| ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) | 4.9 | Type-safe logic, quiz engine, tracker |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) | ES6+ | DOM manipulation, localStorage |
| ![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=flat&logo=chartdotjs&logoColor=white) | 4.x | Weekly sleep bar chart |

> ⚠️ **Zero frameworks** — No React, Vue, Angular, or any CSS framework.

---

## 🎨 Color Palette

```
┌──────────────────────────────────────────────────────────┐
│                 🌙 DARK THEME PALETTE                    │
├──────────────┬───────────┬──────────────────────────────┤
│  Deep Space  │  #0f0c29  │  Primary background          │
│  Midnight    │  #302b63  │  Section backgrounds         │
│  Dark Void   │  #24243e  │  Card backgrounds            │
│  Gold Star   │  #f5c518  │  Accents, CTAs, highlights   │
│  Soft White  │  #e8e8f0  │  Primary text                │
│  Lavender    │  #a7a7b8  │  Secondary text              │
│  Purple Glow │  #a855f7  │  Accent gradient             │
└──────────────┴───────────┴──────────────────────────────┘
```

---

## 🧩 TypeScript Interfaces

### `quiz.ts`

```typescript
interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  scores: number[];
}

interface SleepScore {
  total: number;
  grade: 'Poor' | 'Fair' | 'Good' | 'Excellent';
  tips: string[];
}

function calculateSleepScore(answers: number[]): SleepScore { ... }
```

### `tracker.ts`

```typescript
interface SleepEntry {
  id: string;
  date: string;
  bedtime: string;
  wakeTime: string;
  duration: number;    // calculated hours
  quality: number;     // 1-5 stars
}

function logSleepEntry(entry: SleepEntry): void { ... }
function getWeeklyData(): SleepEntry[] { ... }
function renderChart(data: SleepEntry[]): void { ... }
```

### `breathing.ts`

```typescript
type BreathPhase = 'inhale' | 'hold-in' | 'exhale' | 'hold-out';

interface BreathingCycle {
  phase: BreathPhase;
  duration: number;   // seconds
  label: string;
  color: string;
}
```

---

## 📱 Sections Overview

| # | Section | Description |
|:--|:--------|:------------|
| 1 | 🌌 **Hero** | Animated star canvas, CTA button, night sky theme |
| 2 | 🎯 **Sleep Score Quiz** | 7 questions, score out of 100, personalized tips |
| 3 | 💡 **Sleep Tips** | 8+ cards, category filters, hover animations |
| 4 | 📊 **Sleep Tracker** | Log sleep, 7-day chart, star rating, history table |
| 5 | 🧘 **Relaxation** | Accordion + Box Breathing visual animator |
| 6 | 🃏 **Myths vs Facts** | 3D flip cards, 6 myth/fact pairs |
| 7 | 🌗 **Theme Toggle** | Dark/Light mode, persisted in localStorage |

---

## ⚙️ tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES6",
    "module": "ES6",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "moduleResolution": "node",
    "lib": ["ES6", "DOM"]
  },
  "include": ["src/**/*"]
}
```

---

## 🌐 Browser Support

| Browser | Supported |
|:-------:|:---------:|
| ![Chrome](https://img.shields.io/badge/Chrome_90+-4285F4?style=flat&logo=googlechrome&logoColor=white) | ✅ Full |
| ![Firefox](https://img.shields.io/badge/Firefox_88+-FF7139?style=flat&logo=firefox&logoColor=white) | ✅ Full |
| ![Safari](https://img.shields.io/badge/Safari_14+-000000?style=flat&logo=safari&logoColor=white) | ✅ Full |
| ![Edge](https://img.shields.io/badge/Edge_90+-0078D7?style=flat&logo=microsoftedge&logoColor=white) | ✅ Full |


---

## 🤝 Contributing

```bash
# 1. Fork the repository on GitHub
# 2. Create your feature branch
git checkout -b feature/amazing-feature

# 3. Commit your changes
git commit -m "Add: amazing feature description"

# 4. Push to branch
git push origin feature/amazing-feature

# 5. Open a Pull Request 🎉
```

### 💡 Ideas for Contribution

- [ ] 🎵 Add sleep sound player (white noise, rain, ocean)
- [ ] 📤 Export sleep data as CSV / PDF
- [ ] 📲 PWA support with offline mode
- [ ] ⏰ Bedtime reminder via Notification API
- [ ] 🌍 Multi-language support (i18n)
- [ ] 📈 Monthly sleep statistics view






## 🙏 Acknowledgements

- 🔬 Sleep science: [NIH Sleep Research](https://www.nhlbi.nih.gov/health/sleep)
- 📊 Charts: [Chart.js](https://www.chartjs.org/)
- 🔤 Fonts: [Google Fonts — Playfair Display + Poppins](https://fonts.google.com/)
- 🎨 Icons: [Heroicons](https://heroicons.com/)

---

<div align="center">

### ⭐ Star this repo if it helped you sleep better!

```
🌙 Made with love for better sleep and brighter mornings 🌅
```

![Footer Wave](https://capsule-render.vercel.app/api?type=waving&color=302b63&height=100&section=footer)

</div>
