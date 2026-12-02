# AtriBOT → Simulations-Only Conversion — Dependency Report

Generated before any code changes, per the "generate a dependency report first" requirement.
Scope: identify every file the **simulation module** needs, list modules to hide, and flag cross-cutting
touch points. No files have been modified, moved, or deleted yet.

---

## 1. Simulation module — files REQUIRED (preserve)

### 1.1 Public routes — route group `app/(user)`
| File | Role |
|---|---|
| `app/(user)/simulations/page.tsx` | Simulation library + category filter chips (`getCategories`, `getPublishedSimulations`) |
| `app/(user)/simulations/[category]/page.tsx` | Category landing page (`getCategoryBySlug`, `getSimulationsByCategory`) |
| `app/(user)/simulations/[category]/[slug]/page.tsx` | Simulation detail: `generateMetadata`, JSON-LD breadcrumb, TOC, related sims, "Try Simulation" launcher (opens `simulation.url`) |
| `app/(user)/simulations/[category]/[slug]/ScreenshotsGallery.tsx` | Client screenshot carousel |

Existing public URLs to preserve:
- `/simulations`
- `/simulations/{category-slug}`
- `/simulations/{category-slug}/{simulation-slug}`

### 1.2 Admin routes — route group `app/(admin)`
| File | Role |
|---|---|
| `app/(admin)/admin/simulations/page.tsx` | List + search + delete + publish status |
| `app/(admin)/admin/simulations/new/page.tsx` | Create simulation (+ inline category creation dialog) |
| `app/(admin)/admin/simulations/[id]/edit/page.tsx` | Edit simulation + publish toggle |
| `app/(admin)/admin/simulations/categories/page.tsx` | Category CRUD |
| `app/(admin)/admin/simulations/_actions.ts` | **De-facto simulation data layer** — all server actions: `getCategories`, `createCategory`, `updateCategory`, `deleteCategory`, `getCategoryBySlug`, `getLessons`, `getSimulations`, `getPublishedSimulations`, `getSimulationsByCategory`, `getSimulationById`, `getSimulationBySlug`, `getSimulationByLessonId`, `createSimulation`, `updateSimulation`, `deleteSimulation` |

### 1.3 Shell / layouts / middleware
| File | Role |
|---|---|
| `app/layout.tsx` | Root: `ClerkProvider`, `IKProvider`, fonts (Nunito/Orbitron), GA, AdSense, organization/website JSON-LD |
| `app/(user)/layout.tsx` | Public shell = `Header` + `main` + `Footer` |
| `app/(admin)/layout.tsx` | Admin shell, sidebar nav, **client-side RBAC gate** (`getUserByClerkId`, `ALLOWED_ADMIN_IDS`, role check) |
| `proxy.ts` | Middleware RBAC — `clerkMiddleware` guarding `/admin(.*)` and `/dashboard(.*)`, DB role check |

### 1.4 Layout / shared components used by simulations
| File | Role |
|---|---|
| `app/(user)/components/header.tsx` | Global nav (contains the `Simulations` link; also triggers `/api/sync-user`) |
| `app/(user)/components/footer.tsx` | Global footer (link set must be trimmed) |
| `app/(user)/components/SearchInput.tsx` | Header search box → routes to `/search` (currently searches tutorials/projects/components only) |
| `components/seo/JsonLd.tsx` | Injects structured data on sim detail page |
| `components/user/TableOfContents.tsx` | Sticky TOC on sim detail page |
| `components/ImageKitProvider.tsx` | Root ImageKit context (for `next/image` sim thumbnails/screenshots) |
| `components/admin/ImageGalleryManager.tsx` | Thumbnail/screenshot upload + URL + drag-reorder in new/edit forms |

### 1.5 UI primitives imported by simulation pages
Verified imports: `components/ui/{button, card, table, dropdown-menu, alert-dialog, badge, input, label, textarea, switch, select, dialog, sheet, skeleton}.tsx`
(plus `tabs`/`tooltip` used elsewhere; `sonner` used by admin pages — see §5).
`components/ui/button.tsx` also provides the `purple` / `purpleOutline` variants used by the library page.

### 1.6 lib / API helpers
| File | Role |
|---|---|
| `lib/imagekit-client.ts` | `uploadImage()` client → used by `ImageGalleryManager` |
| `lib/imagekit.ts` | Server ImageKit client (auth params) |
| `lib/utils.ts` | `cn()` class helper |
| `app/api/imagekit-auth/route.ts` | Auth params endpoint for the above upload flow |
| `app/api/sync-user/route.ts` | Called by `Header` on sign-in; ensures the Clerk user row exists (needed for admin role lookup) |

### 1.7 Database
| File | Role |
|---|---|
| `db/index.ts` | Neon + Drizzle client (`neon(process.env.DATABASE_URL)`) |
| `db/schema.ts` | Tables used by simulations: **`simulations`**, **`categories`** (`type='simulation'`), **`lessonsTable`** (FK target of `simulations.lessonId`, used for the admin "Lesson" dropdown), `usersTable` (RBAC role lookup) |
| `drizzle.config.ts` | Drizzle Kit config |
| `drizzle/*.sql`, `drizzle/meta/*` | Migration history — **do not touch** |

Key relationships (reuse as-is, no new tables):
- `simulations.categoryId → categories.id`
- `simulations.lessonId → lessons.id`
- `categories.type` = `'simulation'`

### 1.8 Static assets
| Path | Role |
|---|---|
| `public/simulations/*.html` | **17 interactive simulations** — the actual runnable content (damping_simulator, fire-sensor, ir-sensor, ldr-sensor, lighting-an-led, limit-switch, magnetic-reed-switch-sensor, mercury-tilt-switch-sensor, mq2-gas-sensor, potentiometer, push-on-push-off, series-and-parallel, soil-moisture-sensor, tactile-switch, touch-sensor, two-way-switch, water-level-sensor) |
| `public/logos/atribot-black.svg`, `public/logos/atribot-white.svg` | Header/footer logos |
| `app/favicon.ico` | Site icon |

### 1.9 Environment
`DATABASE_URL`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY`, `IMAGEKIT_PRIVATE_KEY`, `NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT`
(local file `.env`; Next.js auto-load requires the dot-prefixed name).

---

## 2. Unrelated modules to HIDE (not delete)

### 2.1 Public route group `app/(user)`
- Blog/articles-style content: none public, but editor/admin article routes exist (below)
- Projects: `projects/**`
- Tutorials: `tutorials/**`
- Components catalog: `components/**` (incl. `components/page.tsx`, `components/[category]/**`)
- Courses & lessons: `courses/**`
- Store / e-commerce: `store/**`
- Student: `payments/**`, `my-purchased-projects` (referenced in llms.txt)
- Authors / makers: `authors/**`, `become-a-maker/**`
- Misc dev: `test-upload/**`
- Non-simulation homepage sections: `components/{Hero→repurpose, FeaturedKits, PopularCourses, LatestProjects, LatestTutorials, WhyChoose, CTA, BestProjects, CategoryProjects, FeaturedMakers, FeaturedProject}.tsx`
- Policy pages (keep or hide per preference): `about-us`, `contact-us`, `faq`, `*-policy`, `disclaimer`, `terms-conditions`

### 2.2 Admin route group `app/(admin)/admin`
`articles/**`, `badges/**`, `components/**`, `contact/**`, `courses/**`, `licenses/**`, `posts-tables/**`, `profile/**`, `projects/**`, `settings/**`, `store/**`, `student-projects/**`, `tutorials/**`, `users/**`, `_actions.ts`, and `admin/page.tsx` (dashboard home)

### 2.3 Editor route group `app/(editor)`
Entire `dashboard/**` tree (`components`, `projects`, `tutorials`, `posts-tables`, `payments`, `profile`) + `app/(editor)/layout.tsx`

### 2.4 Student route group `app/(student)`
Entire `student/**` tree (`achievements`, `activate-courses`, `profile`, `projects`, `student/page.tsx`) + `app/(student)/layout.tsx` + `app/(student)/components/**`

### 2.5 API routes to remove from active workflows
`app/api/contact`, `app/api/courses`, `app/api/licenses/**`, `app/api/project-submissions`, `app/api/razorpay/**`, `app/api/user-active-courses`, `app/api/user-badges`
**Keep:** `app/api/imagekit-auth`, `app/api/sync-user`

### 2.6 Orphan after hiding
`components/simulation-modal.tsx` — currently imported **only** by `app/(user)/courses/[slug]/lesson/[lessonId]/page.tsx`. Once courses are hidden it is orphaned; may be repurposed for the sim viewer or left untouched (spec: don't delete yet).

---

## 3. Cross-cutting touch points to UPDATE (cleanup checklist)

| Item | Change needed |
|---|---|
| `app/(user)/components/header.tsx` | Trim nav to Home / Simulations (+ Sign-in). Remove Courses/Store/Projects/Wiki links, `/student`, `/payments` |
| `app/(user)/components/footer.tsx` | Trim Explore/Support/Legal link sets |
| `app/(admin)/layout.tsx` | Nav: keep Dashboard? + Simulations only; drop the other 13 entries |
| `app/(user)/page.tsx` | Replace kits/courses/projects/tutorials sections with simulation-focused homepage |
| `app/sitemap.ts` | Remove components/tutorials/projects/kits entries; keep `/simulations` + sim detail URLs |
| `app/robots.ts` | Keep `/admin`,`/dashboard` disallow (already present) |
| `public/llms.txt` + `app/llms.txt/route.ts` | Rewrite to describe a simulations-only platform |
| `app/(user)/search/**` + `SearchInput.tsx` | Currently searches tutorials/projects/components — repurpose for simulations (or remove search) |
| `app/not-found.tsx` | Verify no dead links |

---

## 4. Things confirmed working / risks

- **RBAC is preserved**: both `proxy.ts` (edge middleware) and `app/(admin)/layout.tsx` (client gate) guard admin. Simulation data-layer actions in `_actions.ts` have **no auth guard themselves** — they are only reachable from guarded admin pages. If any public page imports them (the user library pages do), that's fine (read-only, published-only filtering). No security weakening required.
- **No `<Toaster />` is mounted** anywhere, yet admin sim pages call `sonner`'s `toast.*`. Toasts currently no-op. Consider adding `<Toaster />` when touching the admin layout.
- **`simulations.lessonId`** FK to `lessonsTable` — keep the table and column; only the admin dropdown source is affected.
- **Homepage** currently renders sections pulled from non-simulation tables; a new simulations-focused homepage is required.
- **`/search`** returns tutorials/projects/components only (no simulation search exists today).
- **Deletion is deferred** per spec — hiding should be reversible and lossless.

---

## 5. Proposed execution order (pending approval)

1. Homepage → simulation-focused; wire nav (header/footer) to simulations only.
2. Hide unrelated **public** routes; hide **admin/editor/student** route groups; hide unrelated **API** routes.
3. Restrict admin nav to Simulations; keep RBAC intact.
4. Sitemap / robots / llms.txt updates.
5. Adapt or remove search.
6. Linear cleanup pass (unused imports, dead links).
7. Verify: `next build`, homepage, library, categories, search/filter, detail + HTML viewer, admin CRUD, unauthorized access blocked, data intact.
