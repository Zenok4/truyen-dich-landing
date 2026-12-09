# Nhóm Dịch Truyện — Landing Page

Landing page cho nhóm dịch truyện phi lợi nhuận. Xây dựng với design system tùy chỉnh, animation mượt mà, accessibility-first.

## 🚀 Quick Start

```bash
# Clone repo
git clone https://github.com/Zenok4/truyen-dich-landing.git
cd truyen-dich-landing

# Mở file HTML trực tiếp (không cần server)
# Hoặc dùng live server
npx serve src
```

## 📁 Cấu trúc dự án

```
truyen-dich-landing/
├── .github/
│   └── ISSUE_TEMPLATE/     # Issue templates (Design, Dev, Bug)
├── designs/                # HTML độc lập để review design
│   ├── hero.html
│   └── project-card.html
├── src/
│   ├── index.html          # Trang chính
│   ├── styles/
│   │   ├── tokens.css      # Design tokens (từ DESIGN.md)
│   │   ├── globals.css     # Base, keyframes, utilities
│   │   └── components.css  # Component styles
│   └── scripts/
│       └── main.js         # Interactions (vanilla JS, ES modules)
├── assets/                 # Images, fonts, videos
├── DESIGN.md               # Design token spec (impeccable)
└── README.md
```

## 🎨 Design System

Tokens định nghĩa trong `DESIGN.md` và `src/styles/tokens.css`:

- **Color**: Brand palette (purple/pink anime), surface, background, text, border, state
- **Spacing**: 4px base scale (--space-1 to --space-24)
- **Typography**: Outfit (display), DM Sans (body), JetBrains Mono (code)
- **Border Radius**: --radius-sm to --radius-full
- **Shadow**: --shadow-sm to --shadow-glow-lg
- **Animation**: Duration, easing, keyframes
- **Z-Index**: Scale từ dropdown đến toast
- **Breakpoints**: --bp-sm đến --bp-2xl
- **Container**: --container-sm đến --container-2xl

Chạy `impeccable detect --json` để kiểm tra consistency (phải trả `[]`).

## ✨ Features

- **Hero**: Scroll reveal, particle background, 3D card tilt, counter animation
- **Projects**: Filter tabs (Manga/Novel/Webtoon/Manhwa), hover overlay, badge states
- **Team**: Avatar hover parallax, role badges, social links
- **About**: Process flow animation, feature grid
- **Contact**: Form validation, role selector, Discord/Twitter/Email links
- **Accessibility**: Skip link, ARIA, focus-visible, semantic HTML, color contrast AA
- **Performance**: Vanilla JS, no framework, CSS-first animations, IntersectionObserver

## 🛠️ Development Workflow

### 1. Tạo issue từ template
```bash
# Design task
gh issue create --title "[Design] Hero section — scroll animation & CTA" --body-file .github/ISSUE_TEMPLATE/design-task.yml --label "design,landing-page" --assignee @me

# Dev task (liên quan design issue #2)
gh issue create --title "[Dev] Implement Hero section từ design #2" --body-file .github/ISSUE_TEMPLATE/dev-task.yml --label "development,landing-page" --assignee @me
```

### 2. Branch & Code
```bash
git checkout main && git pull
git checkout -b feat/hero-section-issue-2

# Code changes...
# Test: open designs/hero.html in browser
# Test: open src/index.html in browser
# Verify: impeccable detect --json
```

### 3. Commit & PR
```bash
git add src/hero.html styles/hero.css scripts/hero.js
git commit -m "feat(hero): implement scroll reveal & CTA pulse

- Semantic HTML5: header.hero > .hero-content > h1/p/.cta
- Tailwind tokens from DESIGN.md (--accent, --spacing)
- GSAP ScrollTrigger reveal stagger 150ms
- CSS @keyframes pulse 2s infinite (no prefers-reduced-motion)
- Impeccable detect: clean
- Mobile/desktop first viewport verified

Closes #2"

git push -u origin HEAD
gh pr create --title "feat(hero): scroll reveal & CTA pulse (closes #2)" --body "## Summary\nImplement Hero section per design #2.\n\n## Test Plan\n- [ ] \`impeccable detect --json\` → \`[]\`\n- [ ] Mobile 390px viewport: CTA fully visible\n- [ ] Desktop 1440px viewport: video bg covers\n- [ ] Scroll reveal works on Chrome/Firefox/Safari\n- [ ] Lighthouse: Perf ≥ 90, A11y ≥ 95\n\nCloses #2" --label "feat,landing-page" --reviewer "zenok4"
```

### 4. Review & Merge
```bash
gh pr checks --watch
gh pr merge --squash --delete-branch
```

## 📋 Issue Templates

| Template | Mục đích | Labels |
|----------|----------|--------|
| `design-task.yml` | Thiết kế UI/UX, animation, design system | `design`, `landing-page` |
| `dev-task.yml` | Triển khai code từ design đã approved | `development`, `landing-page` |
| `bug-report.yml` | Báo lỗi visual, JS, a11y, perf | `bug`, `landing-page` |

## 🔧 Tooling

- **impeccable**: Design token linting (`npx impeccable detect --json`)
- **GSAP**: Scroll animations (CDN hoặc npm)
- **GitHub CLI**: Issue/PR/Project management
- **GitHub Projects v2**: Kanban board cho sprint planning

## 📦 Deploy

Deploy lên Vercel/Netlify/Cloudflare Pages từ `src/` folder.

```bash
# Vercel
npx vercel --prod src

# Netlify
npx netlify deploy --prod --dir=src
```

## 📄 License

MIT — Phi lợi nhuận, cho cộng đồng người đọc truyện.