# Amin Hlel — Personal Site & Blog

My personal website: a short intro, the tech I work with, and a blog where I write about backend engineering, system design, databases and networking.

## Tech stack

- [Angular 21](https://angular.dev) (standalone components, signals)
- [Tailwind CSS 4](https://tailwindcss.com) + [spartan/ui](https://spartan.ng)
- [ng-icons](https://ng-icons.github.io/ng-icons) (Lucide, Remix, Simple Icons)
- [Vitest](https://vitest.dev) for unit tests

## Getting started

```bash
npm install
npm start        # http://localhost:4200
```

| Command         | Description                        |
| --------------- | ---------------------------------- |
| `npm start`     | Run the dev server with live reload |
| `npm run build` | Production build into `dist/`      |
| `npm test`      | Run unit tests                     |

## Project structure

```
src/app/
├── core/
│   ├── components/      # pages: home, blog list, article, home sections
│   ├── data/            # profile, socials and tech stack (portfolio.ts)
│   ├── models/          # Blog and Portfolio types
│   └── services/        # blog posts (blog-posts.ts), theme
└── shared/components/   # navbar, footer, theme toggle
public/images/blog/      # post covers and diagrams (SVG)
```

## Editing content

- **Profile, socials, tech stack** → `src/app/core/data/portfolio.ts`
- **Blog posts** → `src/app/core/services/blog-posts.ts` (the *Database internals* series lives in `database-posts.ts`)

Each post is a list of content blocks:

| Block       | Use for                                       |
| ----------- | --------------------------------------------- |
| `heading`   | Section titles (`h2`–`h4`, feed the table of contents) |
| `paragraph` | Body text                                     |
| `list`      | Ordered or unordered lists                    |
| `steps`     | Numbered "how it works" sequences             |
| `table`     | Comparisons                                   |
| `code`      | Code or flow snippets                         |
| `image`     | Diagrams with a caption                       |
| `callout`   | `info`, `warning`, `success` or `danger` notes |
| `quote`     | Key takeaways                                 |

Text in paragraphs, lists, tables, steps and callouts supports inline markup:
`` `code` ``, `**bold**` and `[link](/posts/some-post)`.
