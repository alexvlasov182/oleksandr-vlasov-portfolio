# Oleksandr Vlasov — Portfolio

Personal portfolio focused on Linux infrastructure, robotics operations and practical engineering work.

**Live site:** https://oleksandr-vlasov.com  
**GitHub:** https://github.com/alexvlasov182

## Focus

- Linux system administration and infrastructure operations
- RHEL, openSUSE, Debian, KVM/libvirt, SSH, systemd, SELinux and firewalld
- Python and Bash automation
- Robotics operations, technical testing and troubleshooting
- Open-source contribution and software quality

The portfolio distinguishes hands-on lab projects from professional experience. It does not present personal lab work as commercial production experience.

## Tech stack

Astro · TypeScript · MDX · CSS · Pagefind

## Local development

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

## Validation and production build

```bash
npm run check
npm run build
npm run preview
```

The static production output is generated in `dist/`.

## Content structure

```text
src/
  content/
    works/       # Project case studies
    blog/        # Technical notes
  pages/
    about/       # Professional profile
    experience/  # Employment and education
    works/       # Project index and detail pages
    blog/        # Technical notes
  consts.ts      # Site identity, navigation and social links
  layouts/       # Shared page layout
  styles/        # Theme styles
```

## Deployment

The site is deployed through Vercel from the `main` branch. The canonical production domain is configured in `astro.config.mjs`.

The visual design is based on the Astro Keel theme. Its typography, spacing, light/dark palettes and overall visual language are intentionally preserved.
