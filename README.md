# EECompass

中南大学电气工程本科课程资料、实验参考与课程设计资源库。学生自主整理，非学校官方网站。

A white-first, editorial engineering website. Source and configuration stay separate from content. No third-party browser requests, tracking, runtime packages, database, account system or payments.

## Run

Requires Node.js 22 or later. No dependency installation is needed.

```sh
npm run dev
```

Open the address printed by the command (port 4173 by default). After editing source or content, stop the server and run the command again; this lightweight version does not provide hot reload.

```sh
npm run check
npm test
npm run build
```

The build writes `dist/`. `npm run preview` serves an existing build. The generated `dist/index.html` also opens directly in ordinary browsers; all internal links are relative and the local search needs no API.

## What is implemented

- 24 pages in preview mode: home, course and project catalogs, 12 detail pages, admissions, research, three Markdown reading previews, about, contact, 404 and a legacy project entry.
- Responsive navigation, light/dark switch, local search with Ctrl/Cmd+K, course/project filtering, empty results and disabled unpublished downloads.
- Original SVG engineering illustrations. These are conceptual, not experimental results or component-level schematics.
- Escaped Markdown with article contents navigation; metadata validation; no raw HTML execution.
- Page metadata, optional canonical URLs / sitemap, preview noindex, security headers and Cloudflare static-assets configuration.
- Node tests and a GitHub Actions build/check workflow. No deployment or billing actions run in this workflow.

## Content editing

| File | Purpose |
| --- | --- |
| `site.config.mjs` | Brand, public contact, site URL, preview mode |
| `content/catalog.mjs` | Courses, projects, research topics and verified paper metadata |
| `content/notes/*.md` | Article text and editorial status |
| `src/components.mjs` | Shared page components |
| `scripts/build.mjs` | Page assembly and static output |
| `public/assets/site.css` | Design tokens, responsive layouts, dark theme |
| `public/assets/site.js` | Search, filters, theme and mobile navigation |

The course/project directories are intentionally marked **整理中**. `repository: null` disables downloading; replace it with an approved HTTPS link when the materials are ready. Do not link an older personal account just to make an empty entry clickable.

Add an article using this frontmatter:

```md
---
title: 文章标题
summary: 一句话说明
section: research
tag: 科研方法
status: draft
---
## 一个小标题

正文。

- 一条记录。
```

`section` must be `projects`, `admissions`, or `research`; `status` must be `draft` or `published`. The small Markdown renderer supports paragraphs, H2/H3 headings, unordered lists, bold, inline code and fenced code. It does not support full CommonMark/MDX, raw HTML, inline images or Markdown link syntax. Paper and resource links are configured in the catalog. Review articles before changing their status to `published`.

`site.preview: true` includes drafts and blocks indexing. With `preview: false`, draft pages and their search entries disappear. Set a real HTTPS `site.url` to generate a sitemap and canonical URLs. Confirm publication choices before disabling preview mode.

## Private browser preview

[Open the current branch in GitHub Codespaces](https://codespaces.new/miles-studio/EE_COMwebsite/tree/design/ee-commons-v04)

Sign in as the repository owner, create the codespace, then open port **4173** in the Ports panel. The committed development-container configuration builds the site and starts the preview automatically. Keep port visibility **Private**. This is an authenticated development preview, not an always-on hosted website. Codespaces stops when inactive; compute and storage count toward the account quota. Do not enable paid overages just to test this site.

See [docs/PREVIEW.md](docs/PREVIEW.md) for the exact steps, restart instructions and the separate Vercel hosting setup.

## Hosting

This repository remains private. Publishing a website is a separate action.

For Cloudflare Workers static assets, connect the intended repository/branch, use `npm run build` as the build command and `npx wrangler deploy` as the deploy command. `wrangler.jsonc` points to `dist/`, preserves `.html` paths, and configures a real 404 page. Provider login, domain configuration and production deployment are not performed by this project. `vercel.json` also configures this project for Vercel, with the build output limited to `dist/`. Access control must be enabled on the hosting service; neither `noindex` nor `public: false` makes the website private.

Official documentation: https://developers.cloudflare.com/workers/static-assets/

Never upload the repository root as the public site; deploy only `dist/`. Keep preview deployments separate from production. Before indexing, review resource permissions, privacy, published/draft status, contact information and the deployment URL.

## Privacy and scope

The website uses the independent brand only. The university and degree-program context are intentionally displayed at the owner's request. No original-account links, personal credentials or private contact details are embedded in the site output. No email address is configured by default.

Source-content checks do **not** remove identity information already recorded in Git history. Configure the GitHub-provided `noreply` commit email before making further public commits, and review existing history before ever making this repository public. This project does not rewrite history or change repository visibility.

Third-party materials retain their own rights. The code does not grant permission to redistribute courseware, papers or other people's documents. No file migration, payment processing, client-data collection or consultation booking has been implemented.

## Verification

See `docs/TESTING.md` for the exact checks and limitations. This is a zero-dependency Node static generator, not an Astro project. A tested, editable static site was preferred to an unverified framework setup in an environment without npm-registry access.

## 学习资料许可 / Content license

本站原创学习资料采用 CC BY-NC-SA 4.0 国际许可协议，允许非商业性下载、学习及分享；分享须保留署名，衍生作品须采用相同或兼容协议。未经授权不得商用。第三方资料遵循原权利人授权；网站代码及专属咨询材料不在此许可范围内。

[CC BY-NC-SA 4.0 许可说明](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) · [完整法律文本](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode)
