# Tabasum Khan — DevOps Portfolio

A cloud-native digital operating system that represents Tabasum's engineering mindset.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 🤖 AI Terminal (Optional)

The portfolio includes an AI terminal assistant. To power it with Claude:

```bash
cp .env.local.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY
```

Without the API key, the terminal still works with a comprehensive local knowledge base.

## 🛠️ Tech Stack

- **Next.js 15** — App Router, SSR
- **React 19** — Latest React
- **TypeScript** — Type safety
- **Tailwind CSS** — Styling
- **Framer Motion** — Animations
- **Lucide React** — Icons

## 📁 Structure

```
src/
├── app/
│   ├── api/terminal/    # AI chat API route
│   ├── globals.css      # Global styles + animations
│   ├── layout.tsx
│   └── page.tsx         # Main page
├── components/
│   ├── sections/        # Page sections
│   └── ui/              # Shared UI components
```

## 🌐 Deploy

```bash
# Build for production
npm run build

# Deploy to Vercel (recommended)
npx vercel
```

## 📸 Sections

1. **Loading Screen** — Animated boot sequence
2. **Hero** — Command center with orbital tech stack
3. **Metrics** — Live infrastructure counters
4. **About** — Interactive architecture diagram
5. **Experience** — Git commit timeline
6. **Skills** — Interactive cloud service map
7. **Projects** — Deployment dashboard cards
8. **GitHub** — Repository showcase
9. **Certifications** — Holographic AWS cert cards
10. **AI Terminal** — Chat with Tabasum AI
11. **Contact** — Mission control
