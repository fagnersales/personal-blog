# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal blog application ("Fagner") built with Next.js 16 (App Router) + Convex backend + Clerk authentication + Tailwind CSS 4. Posts are written in markdown via a Tiptap rich-text editor in the admin panel, stored in Convex, and rendered with react-markdown on the public site.

## Commands

- `npm run dev` — starts both Next.js frontend and Convex backend in parallel
- `npm run dev:frontend` — Next.js dev server only
- `npm run dev:backend` — Convex dev server only (`convex dev`)
- `npm run build` — production build (Next.js)
- `npm run lint` — ESLint (includes `@convex-dev/eslint-plugin`)
- `npx convex dev` — watch mode for Convex functions (auto-deploys on save)

## Architecture

### Frontend (Next.js App Router)
- `app/page.tsx` — home page, lists published posts via `api.posts.list`
- `app/[slug]/page.tsx` — individual post page, fetches by slug via `api.posts.getBySlug`
- `app/about/page.tsx` — static about page
- `app/admin/page.tsx` — authenticated admin panel for CRUD on posts (Clerk auth required)
- `app/layout.tsx` — root layout wraps `ClerkProvider` > `ConvexClientProvider`

All page components are client components (`"use client"`) that use Convex's `useQuery`/`useMutation` hooks.

### Backend (Convex)
- `convex/schema.ts` — single `posts` table with indexes `by_slug` and `by_status_published`
- `convex/posts.ts` — all post queries and mutations:
  - Public: `list` (published posts, desc by publishedAt), `getBySlug`
  - Auth-gated: `listAll`, `getById`, `create`, `update`, `remove`
- `convex/auth.config.ts` — Clerk JWT provider config

### Key Components
- `components/ConvexClientProvider.tsx` — `ConvexProviderWithClerk` wrapper
- `components/PostContent.tsx` — renders markdown with `react-markdown` + `remark-gfm` + `rehype-highlight`
- `components/TiptapEditor.tsx` — rich-text editor using Tiptap with markdown export via `tiptap-markdown`

### Styling
- Tailwind CSS 4 with custom CSS variables in `app/globals.css` (dark theme only)
- Custom color tokens: `--background`, `--foreground`, `--muted`, `--border`
- Hand-written `.prose` styles for markdown rendering and `.tiptap-*` styles for the editor
- Uses Geist and Geist Mono fonts

### Auth Flow
- Clerk handles authentication; `proxy.ts` contains Clerk middleware protecting the `/server` route
- Admin mutations check `ctx.auth.getUserIdentity()` — return empty/null for unauthenticated users on queries, throw on mutations

## Convex Conventions

Follow the rules in `.cursor/rules/convex_rules.mdc`:
- Always use the new function syntax with `args` and `returns` validators
- Use `v.null()` when a function returns null
- Use `internalQuery`/`internalMutation`/`internalAction` for private functions
- Use `withIndex` instead of `filter` for queries
- Schema defined in `convex/schema.ts`; index names should include all field names (e.g. `by_status_published`)
- File-based routing: `convex/posts.ts` exports become `api.posts.*`
- Generated types in `convex/_generated/` — never edit these directly
