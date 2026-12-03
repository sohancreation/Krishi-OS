# 🌾 KrishiOS (`কৃষিOS`) — Bangla Voice & AI Operating System for Smallholder Farmers

> **Aethermind 2026 National Innovation Challenge — Round 1 Official Submission**  
> **Team:** Code er Bhorta &nbsp;|&nbsp; **Category:** 2.1 Agriculture (Agro / Agritech) &nbsp;|&nbsp; **UN SDG:** Goal 2 (Targets 2.3 & 2.4)

[![Event](https://img.shields.io/badge/Aethermind_2026-Round_1_Prototype-166534?style=for-the-badge)](https://github.com/sohancreation/Krishi-OS)
[![Live Prototype](https://img.shields.io/badge/Live_Prototype-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://krishi-os.netlify.app/)
[![Demo Video](https://img.shields.io/badge/Demo_Video-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/R9WSx8uGZLk?si=DJFlKhvxEjAqxUXO)
[![Pitch Deck](https://img.shields.io/badge/Proposal_Doc-Google_Drive-4285F4?style=for-the-badge&logo=googledrive&logoColor=white)](https://drive.google.com/file/d/1_o2-mzRXB6CEgE5C18F5urc_YnQyJAK8/view?usp=sharing)
[![SDG 2](https://img.shields.io/badge/UN_SDG_2-Targets_2.3_%26_2.4-D97706?style=for-the-badge)](#-un-sdg-goal-2-alignment)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](./LICENSE)

---

> ### ⚠️ Aethermind 2026 Rulebook Compliance Notice (Sections 3.2, 5.3 & 7.1–7.2)
> - **Repository Creation Date:** Created on **December 3, 2026** (compliant with the November 25, 2026 cutoff).
> - **Round 1 Static Frontend Exemption:** Prior to **December 11, 2026 at 12:00 PM**, this repository strictly contains the **interactive Round 1 static frontend UI prototype and documentation** (`src/data/mockPrototypeStore.ts` client-side sample data).
> - **Zero Pre-Built Backend / DB / AI Code:** Per Rulebook Sections 3.2 & 5.3, **all backend servers, PostgreSQL migrations/schemas, Edge Functions, API credentials, and live AI/ML inference integrations are intentionally omitted** until the **Round 3 Build Phase (December 11 – December 20, 2026)**.
> - **Open Source & Attribution:** Licensed under the [MIT License](./LICENSE) with full AI, voice synthesis (**ElevenLabs**), external API, and library disclosures listed in [Section 7.2 Attribution](#-ai-audio--open-source-attribution-rulebook-sec-72).

---

## 📋 Submission Links (Round 1)

| Deliverable | Official Link | Notes |
| :--- | :--- | :--- |
| **1. Proposal Doc / Pitch Deck (PDF)** | [Google Drive — Proposal & Pitch Deck PDF](https://drive.google.com/file/d/1_o2-mzRXB6CEgE5C18F5urc_YnQyJAK8/view?usp=sharing) | 7-slide Lean Canvas & pitch deck aligned with Round 1 rubric |
| **2. 3-Minute Bangla Demo Video** | [YouTube — Pitch & Demo Video](https://youtu.be/R9WSx8uGZLk?si=DJFlKhvxEjAqxUXO) | Follows Sec 3.3 time plan (`0:00–3:00`); ElevenLabs AI voiceover declared |
| **3. Public GitHub Repository** | [`https://github.com/sohancreation/Krishi-OS`](https://github.com/sohancreation/Krishi-OS) | Static Round 1 Frontend Mockup & Docs (MIT Licensed) |
| **4. Live Interactive Prototype** | [`https://krishi-os.netlify.app/`](https://krishi-os.netlify.app/) | Hosted on Netlify — static React + Vite UI preview (open demo, no login wall) |

---

## 🎯 Problem Statement (Bangladesh Rural Agriculture)

Agriculture employs nearly half of Bangladesh's workforce, yet **11M+ smallholder farmers** still farm largely on guesswork due to five compounding structural barriers:

1. **Preventable Crop & Livestock Losses (~40%):** Farmers lack instant diagnostic access when diseases strike rice, potatoes, cattle, or fish ponds, resulting in delayed action or chemical overuse.
2. **Hyper-Local Climate Shocks:** Unexpected storms, heatwaves, and fungal humidity spikes destroy harvests without localized plot-level warnings.
3. **Price Opacity & Middlemen:** Smallholders lose margin due to zero real-time visibility into wholesale district mandi rates.
4. **Fragmented Farm Records:** Crops, dairy/poultry, aquaculture, and seasonal ROI ledger tracking are rarely maintained in one unified view.
5. **Language & Literacy Barrier:** Traditional agri-tech tools rely heavily on English forms—leaving rural and low-literacy farmers locked out.

---

## 💡 The KrishiOS (`কৃষিOS`) Solution

**KrishiOS** is a bilingual (**Bangla & English**) voice-first agricultural operating system designed to turn complex agronomic and market signals into simple, actionable daily farm decisions:

- **📸 Photo Disease Triage UI (`সচিত্র রোগ নির্ণয়`):** Upload a leaf, livestock, or pond photo inside the UI prototype to preview structured disease severity, confidence indicators, and Bangla treatment steps.
- **🎙️ Bangla Voice AI Call & Speech Search (`ভয়েস কল ও সার্চ`):** Hands-free WebRTC voice advisor interface plus native Bangla & **Banglish** phonetic search (e.g., typing or speaking `"fosol"`, `"poshu"`, `"bazar"`) across the app.
- **🌦️ Hyper-Local Weather & 7-Day Task Planner (`আবহাওয়া ও কাজের সূচি`):** Actionable farm rules (e.g., *"Pause irrigation for 48h before rain"* or *"Fungal risk alert at 78%+ humidity"*).
- **🚜 Unified Sector ERP & Recharts Analytics (`ফসল • গবাদিপশু • মাছ • অর্থ`):** Track crops, cattle/poultry, fish ponds, harvest ROI charts, and income-expense ledgers side by side.
- **📊 64-District Market Intelligence (`বাজার দর`):** Compare regional wholesale prices across Bangladeshi markets alongside curated agro-input essentials.

---

## 🌍 UN SDG Goal 2 Alignment

KrishiOS directly accelerates **UN SDG Goal 2 — Zero Hunger**:

| Target | How KrishiOS Contributes | Measurable Impact Goals |
| :--- | :--- | :--- |
| **Target 2.3** *(Double Smallholder Productivity & Incomes)* | Early disease triage, balanced ration/input tracking, and 64-district wholesale rate discovery reduce middleman exploitation and boost household margins. | **+30%** seasonal yield uplift · **-40%** preventable losses |
| **Target 2.4** *(Sustainable & Climate-Resilient Agriculture)* | Weather-linked irrigation pause triggers and targeted treatment guidance cut excess groundwater pumping, fuel use, and chemical runoff. | **80%** voice-accessible advisory for low-literacy smallholders |

---

## 💼 Market & Sustainable Business Model

- **Target Segment (B2C):** `11M+` smartphone-equipped smallholder and commercial agro-farms across Bangladesh; institutional reach via **B2B2G** contracts (`$1–$3 / farmer / yr`) with DAE extension programs, agro-NGOs, MFIs, and farmer cooperatives.
- **Accessible bKash / Nagad MFS Pricing:**
  - **15-Day Free Pro Trial** → **Starter Freemium Tier** (core farm ledger & market rates free)
  - **Pro Farmer Plans:** `৳399 / month` · `৳1,699 / 6 months` · `৳2,999 / year` via **bKash & Nagad**.
- **Unit Economics:** Zero hardware CapEx with cloud + AI variable serving cost under `<$0.15 / active user / month` (`~75–80%` gross margin; `<2-month` payback), targeting **100K active farms** (`15% paid + 25K B2B`) for **$1.1M+ ARR**.

---

## 🛠️ Architecture & Tech Stack

### 1. Active in This Round 1 Repository (Static UI Prototype Only)
Every screen, modal, chart, and navigation flow runs locally in the browser using **`src/data/mockPrototypeStore.ts`**:

| Layer | Technology / Library | Purpose in Round 1 Mockup |
| :--- | :--- | :--- |
| **UI Framework** | React 18, TypeScript, Vite (`vite-plugin-pwa`) | Single-page interactive UI wireframe & responsive layout |
| **Design System** | Tailwind CSS, shadcn/ui (Radix UI primitives), Lucide React | Accessible cards, modals, sheets, forms, & switches |
| **State & Routing** | TanStack Query v5, React Router DOM v6 | Client-side state synchronization across demo farm views |
| **Visualizations** | Recharts | Crop yield, livestock production, cost-split pie & ROI charts |
| **Search & Voice UI** | Custom Banglish Fuzzy Parser + Browser Web Speech API UI | Bangla / Banglish search bar & microphone voice capture UI |
| **Form Validation** | React Hook Form, Zod | Onboarding wizard & interactive farm data entry dialogs |

### 2. Planned Production Architecture (To Be Built Dec 11 – Dec 20, Round 3)
*Excluded from GitHub prior to December 11, 2026 per Rulebook Sec 5.3:*
- **Backend & Multi-Tenant DB:** Supabase PostgreSQL with Row-Level Security (`RLS`), Auth & Image Storage.
- **Deno Serverless Edge Functions:** 4 isolated functions (`smart-advisory`, `image-diagnosis`, `weather-engine`, `production-analysis`) fusing 5 farm telemetry streams.
- **AI & Voice Engines:** Google **Gemini 2.5 Flash Vision** (leaf/animal diagnostics), Google **Gemini 3 Flash Preview** (Bangla advisory & 7-day planning), **Vapi AI WebRTC SDK** (live two-way Bangla phone calls), and **OpenWeatherMap API** (64-district weather alerts).
- **Mobile Packaging:** Capacitor Android APK & iOS builds with offline PWA caching.

---

## 🗓️ 10-Day Round 3 Build Execution Plan (`Dec 11 – Dec 20, 2026`)

| Sprint Window | Milestones & Deliverables | Verification Target |
| :--- | :--- | :--- |
| **Days 1–3 (`Dec 11–13`)** | Design PostgreSQL schema + RLS policies, Supabase Auth, 5-step onboarding backend, and Crop / Livestock / Pond CRUD + Finance persistence. | Multi-author daily commits |
| **Days 4–6 (`Dec 14–16`)** | Build Deno `weather-engine` (64-district alerts), live wholesale market price sync, and production Recharts pipeline. | End-to-end data sync |
| **Days 7–8 (`Dec 17–18`)** | Implement Gemini 2.5 `image-diagnosis`, Gemini 3 `smart-advisory`, automated 7-day AI task queue & Vapi WebRTC voice call integration. | Live AI & voice demo |
| **Days 9–10 (`Dec 19–20`)** | Package offline PWA + Capacitor Android build, full integration testing, update documentation & freeze repository cleanly before **Dec 21 02:00 PM**. | `8+ / 10` commit days verified |

---

## 🤖 AI, Audio & Open-Source Attribution (Rulebook Sec 7.2)

In full compliance with **Section 7.2** of the Aethermind 2026 Rulebook, all AI tools, synthetic audio generators, third-party APIs, and open-source libraries used across Round 1 artifacts and our planned build are transparently declared below:

| Category | Tool / Service / Library | Usage Scope & Role |
| :--- | :--- | :--- |
| **AI Voice Generation (Audio)** | **ElevenLabs** | Generated natural Bengali female voiceover narration (`monika` voice track) for the [3-minute Round 1 YouTube Pitch Video](https://youtu.be/R9WSx8uGZLk?si=DJFlKhvxEjAqxUXO) (watermarked / declared as AI-synthesized voice). |
| **AI Coding & Design Assistance** | **Antigravity / AI Coding Assistants** | Assisted with Round 1 static UI mockup decoupling, responsive Tailwind layout polish, bilingual localization checks, and pitch deck / `README.md` structuring. |
| **Open-Source UI & Build Stack** | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Radix UI, Recharts, TanStack Query, Lucide Icons, Zod, Sonner, Vitest | Core open-source web framework, charts, UI primitives, and test harness powering the Round 1 interactive mockup. |
| **Video & Media Processing** | **FFmpeg / Python (`Pillow`, `pypdfium2`)** | Automated rendering and compositing of the 1080p pitch deck and 3-minute Bangla pitch video with timed captions and chapter visuals. |
| **Browser & Planned External APIs** | Web Speech API *(Active UI)*; Supabase, Google Gemini 2.5 & 3 Flash, Vapi AI WebRTC SDK, OpenWeatherMap API *(Planned Round 3)* | Browser speech input UI in Round 1; serverless DB, vision/text AI, live voice streaming, and district weather feeds scheduled strictly for **Dec 11–20**. |

---

## 📂 Round 1 Repository Structure

```text
Krishi-OS/
├── netlify.toml                   # Netlify SPA build & routing config
├── public/                        # Favicons, PWA app icons & manifest assets
├── src/
│   ├── assets/                    # KrishiOS branding assets
│   ├── components/                # UI screens, charts, search dropdown & modal wireframes
│   │   ├── crops/ livestock/ fish/# Sector logging dialogs
│   │   ├── dashboard/             # Overview cards, weather preview, Recharts ROI, alerts
│   │   ├── finance/ production/   # Financial & harvest log forms
│   │   ├── layout/                # Responsive header (Banglish/Voice search) & sidebar
│   │   ├── tutorial/              # 14-step interactive product tour overlay
│   │   └── voice/                 # Voice call & configuration wireframe modals
│   ├── contexts/                  # Demo AuthContext, LanguageContext (BN/EN), Voice UI Context
│   ├── data/
│   │   ├── bangladeshLocations.ts # District & Upazila reference list
│   │   └── mockPrototypeStore.ts  # Client-side static demo data (zero DB/backend)
│   ├── hooks/                     # React Query hooks reading/updating local prototype store
│   └── pages/                     # Route views (Dashboard, Crops, Livestock, Fish, AI, Market, etc.)
├── LICENSE                        # MIT Open Source License
└── README.md                      # Competition documentation & Rulebook disclosures
```

---

## ⚙️ Run the Static Prototype Locally

### Prerequisites
- **Node.js** `v18+` (or `v20+`) and `npm`

### Commands

```bash
# 1. Clone the Round 1 repository
git clone https://github.com/sohancreation/Krishi-OS.git
cd Krishi-OS

# 2. Install frontend dependencies
npm install

# 3. Start the interactive UI prototype
npm run dev

# 4. Run type-check / unit tests / production static bundle
npm run test
npm run build
```

*(No `.env` variables, database migrations, or API keys are required for the Round 1 static UI prototype.)*

---

## 👥 Team Code er Bhorta

- **Sohanur Rahman Sohan** — Team Lead & Full-Stack / AI Systems Architect ([GitHub @sohancreation](https://github.com/sohancreation) · `sohanfardin546@gmail.com`)
- **Mohaiminul** — Research, Product & Operations (`mohaiminul118@gmail.com`)

---

<p align="center">
  Built with 🌱 by <strong>Team Code er Bhorta</strong> for <strong>Aethermind 2026</strong> — Empowering Bangladesh's Smallholder Farmers.
</p>
