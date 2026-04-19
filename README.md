# Secure File Manager

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/avi4141926-beep/arbi-the-life-arbitrator)

A production-ready full-stack application built with **React**, **Convex**, and **Cloudflare Workers**. Features secure user authentication (email/password with OTP verification, anonymous login), file upload/storage/management, responsive UI with dark mode, and seamless edge deployment.

## ✨ Features

- **Authentication**: Email/password signup/signin with 6-digit OTP verification, password reset, anonymous login
- **File Management**: Upload, list, download, and delete files per user with Convex Storage & Database
- **Modern UI**: shadcn/ui components, Tailwind CSS, sidebar layout, theme toggle (light/dark)
- **Real-time**: Convex queries/mutations for instant sync
- **Edge-Optimized**: Cloudflare Workers for API routing (Hono), static assets via Pages/Workers Sites
- **Type-Safe**: Full TypeScript end-to-end
- **Responsive**: Mobile-first design with smooth animations
- **Production-Ready**: Error handling, logging, CORS, health checks

## 🛠 Tech Stack

| Frontend | Backend | Deployment | Tools |
|----------|---------|------------|-------|
| React 18 | Convex (queries/mutations/actions) | Cloudflare Workers/Pages | Bun, Vite, Tailwind, shadcn/ui |
| React Router | Hono (API routing) | Wrangler | TypeScript, Lucide Icons |
| TanStack Query | Convex Auth (OTP email) | Convex Cloud | ESLint, Prettier |
| Zustand/Immer | Convex Storage |  | Sonner (toasts) |

## 🚀 Quick Start

### Prerequisites
- [Bun](https://bun.sh/) (package manager)
- [Cloudflare Account](https://dash.cloudflare.com/) (free tier)
- [Convex Account](https://dashboard.convex.dev/) (free tier)

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd arbi-app-p1cu1ptm37xprdxtt6nuu
bun install
```

### 2. Environment Setup
Create `.env` (or use Wrangler secrets):
```
VITE_CONVEX_URL=https://your-project.convex.cloud
ANDROMO_SMTP_URL=https://your-smtp.andromo.com
ANDROMO_SMTP_API_KEY=your-smtp-key
```

### 3. Deploy Backend (Convex)
```bash
bun run backend:deploy
```
- Follow Convex dashboard link to link project
- Add SMTP env vars in Convex dashboard (ANDROMO_SMTP_URL, ANDROMO_SMTP_API_KEY)
- Copy `VITE_CONVEX_URL` from Convex dashboard

### 4. Local Development
```bash
bun run dev
```
- Frontend: http://localhost:3000 (Vite)
- Backend: Auto-synced via Convex
- API: Handled by Workers dev server

## 💻 Development

| Script | Description |
|--------|-------------|
| `bun run dev` | Start dev server (frontend + Workers proxy) |
| `bun run build` | Build for production (deploys backend first) |
| `bun run preview` | Preview production build |
| `bun lint` | Run ESLint |
| `bun run cf-typegen` | Generate Worker types |

- **Hot Reload**: Vite for instant frontend updates
- **Database**: Auto-managed by Convex (schema in `convex/schema.ts`)
- **Custom Routes**: Add to `worker/userRoutes.ts` (Hono app)
- **Components**: Extend shadcn/ui in `src/components/ui/`
- **Convex Functions**: Edit `convex/*.ts`, run `npx convex dev` for sync

### Adding Features
1. Convex queries/mutations: `convex/*.ts`
2. React pages: `src/pages/*.tsx`
3. API routes: `worker/userRoutes.ts`
4. UI: `src/components/` (use shadcn CLI: `bunx shadcn-ui@latest add <component>`)

## ☁️ Deployment

Deploy to Cloudflare in **minutes** (zero-config):

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/avi4141926-beep/arbi-the-life-arbitrator)

### Steps
1. **Backend** (Convex): `bun run backend:deploy`
2. **Frontend + Workers**:
   ```bash
   bun run deploy
   ```
   - Deploys Worker (`wrangler deploy`)
   - Uploads static assets automatically

3. **Custom Domain** (optional):
   ```bash
   wrangler pages domain add your-domain.com
   ```

### CI/CD
- GitHub Actions: Use `wrangler deploy` in workflow
- Env vars: Set via Wrangler secrets (`wrangler secret put <KEY>`)

## 📚 Documentation

- [Convex Guide](https://docs.convex.dev/)
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Auth Flow](src/components/SignInForm.tsx) - OTP via custom SMTP
- [File Upload](convex/files.ts) - Secure per-user storage

## 🤝 Contributing

1. Fork & PR
2. Follow ESLint/Prettier
3. Test changes: `bun run dev`
4. Update README for new features

## 📄 License

MIT - See [LICENSE](LICENSE) (add if needed)