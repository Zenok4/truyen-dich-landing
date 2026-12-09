# DESIGN.md — Landing Page Nhóm Dịch Truyện

Design token spec cho landing page. Dùng với `impeccable` để detect inconsistency.

## Color Tokens

```css
:root {
  /* Brand — anime-inspired palette */
  --color-brand-50:  #fdf4ff;
  --color-brand-100: #fae8ff;
  --color-brand-200: #f5d0fe;
  --color-brand-300: #f0abfc;
  --color-brand-400: #e879f9;
  --color-brand-500: #d946ef;  /* primary accent */
  --color-brand-600: #c026d3;
  --color-brand-700: #a21caf;
  --color-brand-800: #86198f;
  --color-brand-900: #701a75;
  --color-brand-950: #4a044e;

  /* Surface */
  --color-surface:     #ffffff;
  --color-surface-dim: #fafafa;
  --color-surface-bright: #ffffff;

  /* Background */
  --color-bg-primary:   #0a0a0a;
  --color-bg-secondary: #121212;
  --color-bg-tertiary:  #1a1a1a;
  --color-bg-elevated:  #1e1e1e;

  /* Text */
  --color-text-primary:   #fafafa;
  --color-text-secondary: #a3a3a3;
  --color-text-muted:     #737373;
  --color-text-inverse:   #0a0a0a;
  --color-text-accent:    #f0abfc;

  /* Border */
  --color-border-subtle:  #2a2a2a;
  --color-border-default: #3d3d3d;
  --color-border-strong:  #525252;
  --color-border-focus:   #d946ef;

  /* State */
  --color-success: #22c55e;
  --color-warning: #f59e0b;
  --color-error:   #ef4444;
  --color-info:    #3b82f6;

  /* Gradient */
  --gradient-hero: linear-gradient(135deg, #0a0a0a 0%, #1a0a1a 50%, #0a0a0a 100%);
  --gradient-brand: linear-gradient(135deg, #d946ef 0%, #a21caf 100%);
  --gradient-card: linear-gradient(145deg, #1e1e1e 0%, #121212 100%);
}
```

## Spacing Tokens (4px base)

```css
:root {
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  20px;
  --space-6:  24px;
  --space-8:  32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
}
```

## Typography Tokens

```css
:root {
  /* Font families */
  --font-display: "Outfit", "Noto Sans JP", system-ui, sans-serif;
  --font-body:    "DM Sans", "Noto Sans JP", system-ui, sans-serif;
  --font-mono:    "JetBrains Mono", "Fira Code", monospace;

  /* Font sizes (clamp for fluid) */
  --text-xs:   clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
  --text-sm:   clamp(0.875rem, 0.825rem + 0.25vw, 1rem);
  --text-base: clamp(1rem, 0.925rem + 0.375vw, 1.125rem);
  --text-lg:   clamp(1.125rem, 1.025rem + 0.5vw, 1.25rem);
  --text-xl:   clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem);
  --text-2xl:  clamp(1.5rem, 1.25rem + 1.25vw, 2rem);
  --text-3xl:  clamp(1.875rem, 1.5rem + 1.875vw, 2.5rem);
  --text-4xl:  clamp(2.25rem, 1.75rem + 2.5vw, 3.5rem);
  --text-5xl:  clamp(3rem, 2.25rem + 3.75vw, 5rem);

  /* Font weights */
  --weight-light:    300;
  --weight-normal:   400;
  --weight-medium:   500;
  --weight-semibold: 600;
  --weight-bold:     700;
  --weight-extrabold: 800;

  /* Line heights */
  --leading-tight: 1.1;
  --leading-snug:  1.375;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
}
```

## Border Radius

```css
:root {
  --radius-none: 0;
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   12px;
  --radius-xl:   16px;
  --radius-2xl:  24px;
  --radius-full: 9999px;
}
```

## Shadow Tokens

```css
:root {
  --shadow-sm:  0 1px 2px 0 rgb(0 0 0 / 0.3);
  --shadow-md:  0 4px 6px -1px rgb(0 0 0 / 0.4), 0 2px 4px -2px rgb(0 0 0 / 0.3);
  --shadow-lg:  0 10px 15px -3px rgb(0 0 0 / 0.4), 0 4px 6px -4px rgb(0 0 0 / 0.3);
  --shadow-xl:  0 20px 25px -5px rgb(0 0 0 / 0.4), 0 8px 10px -6px rgb(0 0 0 / 0.3);
  --shadow-glow: 0 0 30px -5px rgb(217 70 239 / 0.4);
  --shadow-glow-lg: 0 0 60px -10px rgb(217 70 239 / 0.5);
}
```

## Animation Tokens

```css
:root {
  /* Durations */
  --duration-instant: 0ms;
  --duration-fast:    150ms;
  --duration-normal:  250ms;
  --duration-slow:    350ms;
  --duration-slower:  500ms;

  /* Easings */
  --ease-linear:     linear;
  --ease-in:         cubic-bezier(0.4, 0, 1, 1);
  --ease-out:        cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out:     cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring:     cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-bounce:     cubic-bezier(0.68, -0.55, 0.265, 1.55);

  /* Keyframes (defined in globals.css) */
  --keyframes-fade-in:        fadeIn var(--duration-normal) var(--ease-out);
  --keyframes-slide-up:       slideUp var(--duration-slow) var(--ease-out);
  --keyframes-slide-down:     slideDown var(--duration-slow) var(--ease-out);
  --keyframes-scale-in:       scaleIn var(--duration-normal) var(--ease-spring);
  --keyframes-pulse:          pulse 2s var(--ease-in-out) infinite;
  --keyframes-shimmer:        shimmer 2s var(--ease-in-out) infinite;
  --keyframes-float:          float 3s var(--ease-in-out) infinite;
  --keyframes-rotate-slow:    rotateSlow 20s var(--ease-linear) infinite;
}
```

## Z-Index Scale

```css
:root {
  --z-dropdown:   100;
  --z-sticky:     200;
  --z-fixed:      300;
  --z-modal-backdrop: 400;
  --z-modal:      500;
  --z-popover:    600;
  --z-tooltip:    700;
  --z-toast:      800;
}
```

## Breakpoints

```css
:root {
  --bp-sm:  640px;
  --bp-md:  768px;
  --bp-lg:  1024px;
  --bp-xl:  1280px;
  --bp-2xl: 1536px;
}
```

## Container Widths

```css
:root {
  --container-sm:  640px;
  --container-md:  768px;
  --container-lg:  1024px;
  --container-xl:  1280px;
  --container-2xl: 1400px;
  --container-full: 100%;
}
```

## Component Token Examples

```css
/* Button */
.btn {
  --btn-height: 44px;
  --btn-padding-x: var(--space-6);
  --btn-font-size: var(--text-sm);
  --btn-font-weight: var(--weight-semibold);
  --btn-radius: var(--radius-lg);
  --btn-transition: all var(--duration-fast) var(--ease-out);
}

.btn-primary {
  background: var(--gradient-brand);
  color: var(--color-text-inverse);
  box-shadow: var(--shadow-glow);
}
.btn-primary:hover { box-shadow: var(--shadow-glow-lg); transform: translateY(-1px); }
.btn-primary:active { transform: translateY(0); box-shadow: var(--shadow-glow); }

/* Card */
.card {
  background: var(--gradient-card);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  transition: all var(--duration-normal) var(--ease-out);
}
.card:hover {
  border-color: var(--color-border-default);
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

/* Input */
.input {
  background: var(--color-bg-tertiary);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-4);
  color: var(--color-text-primary);
  font-size: var(--text-base);
  transition: border-color var(--duration-fast), box-shadow var(--duration-fast);
}
.input:focus {
  outline: none;
  border-color: var(--color-border-focus);
  box-shadow: 0 0 0 3px rgb(217 70 239 / 0.2);
}
```

## Usage Rules

1. **Chỉ dùng token** — không hardcode màu, spacing, font-size
2. **Mobile-first** — viết base cho mobile, override lên breakpoint
3. **Animation** — respect `prefers-reduced-motion` KHÔNG (theo yêu cầu), nhưng vẫn cung cấp fallback static
4. **Contrast** — text/background phải ≥ 4.5:1 (AA), ≥ 7:1 (AAA cho body text)
5. **impeccable detect** — chạy trước commit, phải trả `[]`

## Verification

```bash
# Detect inconsistency
impeccable detect --json

# Lint CSS custom properties usage
impeccable lint --json
```