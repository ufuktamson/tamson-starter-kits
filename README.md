# Tamson Starter Kits

> **Built for developers. Engineered for AI agents.**
> Stop rebuilding foundations. Start building products.

Tamson Starter Kits give you a tested starting point for a mobile app, a web app, an API, or all
three together. You pick the features you need in one interactive command. You get a project that
you and your coding agent can read, extend and verify.

This repository holds the official website and documentation:
<https://ufuktamson.github.io/tamson-starter-kits/>

> **Status: v0.2.0 release guide.**
> [`create-tamson-app`](https://www.npmjs.com/package/create-tamson-app) is on npm with provenance,
> and the CLI selects the latest stable starter tags. See [Release status](#release-status).

Run `npm run dev` in the generated web, API or full-stack project. Start Docker with Compose v2 first for API and full stack. For mobile, run `npm run ios` or `npm run android`. With sign-in selected, standalone clients offer an automatic local demo. The full stack uses real registration.

## Why Tamson?

A coding agent can write an app. It should not have to invent the app's foundation every time.

| From a blank prompt                                                | From a Tamson starter                                                                |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| A different structure, set of libraries and error format each time | One feature-based architecture across mobile, web and API, enforced by ESLint        |
| Authentication and security headers written from scratch, untested | Sign-in with refresh-token rotation, backed by unit, integration and cross-app tests |
| Versions picked from memory                                        | Pinned versions, committed lockfiles and a written purpose for every dependency      |
| No written rules, so every session rediscovers the project         | `AGENTS.md`, architecture notes and one `npm run validate` that checks the work      |

## Quick start

You need Node.js 26.15 or later 26.x, npm 11, Git and `tar`. No account or token is needed:

```sh
npm create tamson-app
```

The package is [`create-tamson-app` on npm](https://www.npmjs.com/package/create-tamson-app). The
[Getting Started guide](https://ufuktamson.github.io/tamson-starter-kits/docs/getting-started.html)
walks through every step.

### From source

The repositories are public, so you can also run the CLI from a clone:

```sh
git clone https://github.com/ufuktamson/create-tamson-app.git
cd create-tamson-app
npm ci && npm run build
node dist/cli.js
```

Without `--ref`, the CLI uses each starter's latest stable release tag;
`--ref main` selects unreleased commits.

## Choose a starter

| Starter                                                                      | Use it for                       | Highlights                                                                                       |
| ---------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------ |
| [`react-native-starter`](https://github.com/ufuktamson/react-native-starter) | A mobile app for iOS and Android | Expo SDK 58 development builds, React Native 0.88, themes, English and Turkish, optional sign-in |
| [`nextjs-starter`](https://github.com/ufuktamson/nextjs-starter)             | A web app or site                | Next.js 16 App Router, React 19, per-request CSP nonce, encrypted cookie sessions                |
| [`nestjs-starter`](https://github.com/ufuktamson/nestjs-starter)             | A REST API                       | NestJS 12, PostgreSQL 18, Prisma 7, OpenAPI 3.1, Problem Details, Docker                         |
| [`fullstack-starter`](https://github.com/ufuktamson/fullstack-starter)       | API, web and mobile together     | One question set, one sign-in contract, ports and secrets set up for you                         |

Not sure which one to choose? The
[starter guides](https://ufuktamson.github.io/tamson-starter-kits/docs/index.html) compare them.

## Modules

Core is always included. Optional modules are chosen at setup through the Recommended, Full,
Minimal or Custom profiles. Unselected modules are removed along with their code, packages,
variables, docs and tests. ★ marks the Recommended profile.

| Starter      | Optional modules                                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------------- |
| React Native | `auth` ★                                                                                                            |
| Next.js      | `auth` ★, `query` ★, `state` ★, `uploads`, `telemetry` ★                                                            |
| NestJS       | `users` ★, `auth` ★ (needs `users`), `rbac` ★ (needs `auth`), `redis`, `queue` (needs `redis`), `telemetry` ★       |
| Full stack   | `auth` ★, `rbac` ★ (needs `auth`), `redis`, `queue` (needs `redis`), `telemetry` ★, `query` ★, `state` ★, `uploads` |

Every valid selection is checked by each starter's `npm run check:modules`: 24 for NestJS, 64 for
Next.js and 2 for React Native. The full stack maps all 144 of its selections to valid
selections in each app.

## Architecture

```text
                  ┌───────────────────────────────┐
                  │ nestjs-starter (API)          │
                  │ accounts, tokens, PostgreSQL  │
                  └───────────────┬───────────────┘
                                  │  reference auth contract 2.0.0
                ┌─────────────────┴─────────────────┐
┌───────────────┴───────────────┐   ┌───────────────┴───────────────┐
│ nextjs-starter (web)          │   │ react-native-starter          │
│ session in an encrypted,      │   │ refresh token in              │
│ HttpOnly cookie               │   │ SecureStore                   │
└───────────────────────────────┘   └───────────────────────────────┘
```

- Each starter is an independent repository with its own lockfile, tests, docs and `AGENTS.md`.
- The full-stack starter does not copy code. It pins one tested commit of each starter, runs each
  starter's own initializer and coordinates the apps with plain Node.js scripts.
- `npm run check:contract` fails if the copies of the auth contract differ.

Read more in the
[Architecture guide](https://ufuktamson.github.io/tamson-starter-kits/docs/architecture.html).

## Built for AI agents

Every repository includes an `AGENTS.md` contract and a one-line `CLAUDE.md` that imports it. The
contract tells any coding agent what to read first, which commands prove a change, where code
belongs and when to stop and ask. Lint rules, type checks and tests back these rules up. No
provider SDK, IDE plugin or project-management integration is required.

The
[AI-Assisted Development guide](https://ufuktamson.github.io/tamson-starter-kits/docs/ai-assisted-development.html)
has a provider-neutral workflow and reusable prompts for features, fixes, refactors and tests.

## Repositories

| Repository                                                                     | Purpose                                                 |
| ------------------------------------------------------------------------------ | ------------------------------------------------------- |
| [`tamson-starter-kits`](https://github.com/ufuktamson/tamson-starter-kits)     | This repository: website and documentation              |
| [`engineering-standards`](https://github.com/ufuktamson/engineering-standards) | Shared standards, architecture blueprints and ADRs      |
| [`react-native-starter`](https://github.com/ufuktamson/react-native-starter)   | Expo mobile app template                                |
| [`nextjs-starter`](https://github.com/ufuktamson/nextjs-starter)               | Next.js App Router web app template                     |
| [`nestjs-starter`](https://github.com/ufuktamson/nestjs-starter)               | NestJS REST API template                                |
| [`fullstack-starter`](https://github.com/ufuktamson/fullstack-starter)         | API, web and mobile composed from pinned starters       |
| [`create-tamson-app`](https://github.com/ufuktamson/create-tamson-app)         | The interactive CLI that creates projects from starters |

## Release status

| State                 | What it covers                                                                                                                                                                                                                            |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Verified in hosted CI | Quality gates, tests, secret scans and audits of every code repository in both profiles; Docker images; Android and iOS builds; Maestro flows on an Android emulator; CLI generation on Linux and macOS; the full stack in three profiles |
| First release         | `v0.1.0` tags in all seven repositories; `create-tamson-app` 0.1.0 on npm with provenance (2026-12-12)                                                                                                                                    |
| Accepted manually     | A full-stack project generated with the CLI, with shared sign-in, sign-out, language and theme switching on web and iOS. Terminal UX follow-up done                                                                                       |
| Open                  | Store release signing with real keys, iOS end-to-end flows and physical devices; the Next.js security release (G-NX1), checked on 2026-12-15; accepted dependency alerts                                                                  |

All seven repositories are public and GitHub Actions runs on every push. Every job passed on the
v0.1.0 release commits on 2026-12-12, including the mobile Maestro flows. The detailed tracker is
[`engineering-standards/PROGRESS.md`](https://github.com/ufuktamson/engineering-standards/blob/main/PROGRESS.md).

## Preview this site locally

The site is plain HTML, CSS and JavaScript. It has no build step and no dependencies.

```sh
python3 -m http.server 8080
```

Open <http://localhost:8080/>. All links are relative, so the same files work under the GitHub
Pages project path `/tamson-starter-kits/`. The site uses no analytics, tracking or cookies. Your
theme choice is kept in `localStorage`.

| Path                  | Contents                                                 |
| --------------------- | -------------------------------------------------------- |
| `index.html`          | Home page                                                |
| `docs/*.html`         | Documentation pages, each a complete static page         |
| `assets/css/site.css` | Design tokens, light and dark themes, layout, components |
| `assets/js/site.js`   | Navigation, search, table of contents, code highlighting |
| `assets/js/home.js`   | The home page terminal walkthrough                       |

To add a page, create `docs/<name>.html` from an existing page and add it to the `NAV` list at the
top of `assets/js/site.js`. The sidebar, pager and search pick it up from there.

## Contributing

Issues and pull requests are welcome. Read the [Community guide](https://ufuktamson.github.io/tamson-starter-kits/docs/community.html)
and each repository's `AGENTS.md` first. Report security issues privately, as described in the
[Security guide](https://ufuktamson.github.io/tamson-starter-kits/docs/security.html#reporting).

## Sponsor

Tamson Starter Kits is free and MIT licensed. If it saves you time, you can support its
maintenance through [GitHub Sponsors](https://github.com/sponsors/ufuktamson).

## License

[MIT](LICENSE) © Niyazi Ufuk Tamson
