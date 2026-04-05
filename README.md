# BeforeYou • Reality Mining Frontend

> An unflinching reality-mining engine. We don't just simulate; we audit the fabric of your next big decision using high-fidelity social signals and market truth.

## 🌌 Overview
BeforeYou is a decision-intelligence platform that uses real-time signals from across the web (Reddit, LinkedIn, Glassdoor, etc.) to expose the "Reality Gap" between common promises and brutal outcomes.

## 🛠 Features
- **The Graph**: Visualizing high-frequency reality signals and truth nodes.
- **Claw-Logic Synthesis**: An institutional-grade UI designed for clarity and absolute honesty.
- **Reality Reports**: One-click generation of professional PDF audits.
- **Decision Studio**: Dual-path simulation comparing "Alpha" and "Beta" life paths.
- **Interactive Oracle**: Real-time chat with the reality intelligence layer.

## 🚀 Tech Stack
- **Framework**: [Vite](https://vitejs.dev/) + [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [Framer Motion](https://www.framer.com/motion/)
- **Iconography**: [Lucide React](https://lucide.dev/)
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF) + [autoTable](https://github.com/simonbengtsson/jspdf-autotable)

## 📦 Getting Started
1. **Install dependencies**: 
   ```bash
   pnpm install
   ```
2. **Configure Environment**: 
   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE=http://localhost:5001/api/mining
   ```
3. **Run Development Server**: 
   ```bash
   pnpm run dev
   ```

## 🌍 Deployment
This frontend is configured for deployment on **Vercel**. 
- **Root Directory**: `frontend`
- **Environment Variables**: Ensure `VITE_API_BASE` is set to your deployed Render URL in the Vercel dashboard.
