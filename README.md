# ANU Educational Institutions — Restructured React App

## What Was Fixed

The original project had **two routing systems** fighting each other:
- `@tanstack/react-router` (file-based routes in `routes/`)
- `react-router-dom` (used in `App.jsx`, `Navbar`, `BranchCard`)

`BranchCard` used TanStack's `<Link params={}>` inside an RRD `BrowserRouter` → crash.  
`BranchDetails` was registered at `/BranchDetails` not `/branches/:slug` → blank pages.

**All routing is now unified under `react-router-dom` v6.**

---

## Getting Started

```bash
cd anu-edu
npm install
npm run dev
```

Open http://localhost:5173

---

## URL Structure

| URL                        | Page                              |
|----------------------------|-----------------------------------|
| `/`                        | Main homepage                     |
| `/about`                   | About page                        |
| `/branches`                | Branch directory (all 7 cards)    |
| `/courses`                 | Courses overview                  |
| `/admissions`              | Admissions page                   |
| `/facilities`              | Campus facilities                 |
| `/gallery`                 | Gallery                           |
| `/contact`                 | Contact page                      |
| `/paramedical`             | Paramedical mini-site home        |
| `/paramedical/courses`     | Paramedical courses               |
| `/paramedical/faculty`     | Paramedical faculty               |
| `/paramedical/facilities`  | Paramedical facilities            |
| `/paramedical/placements`  | Paramedical placements            |
| `/paramedical/contact`     | Paramedical contact               |
| `/defence/*`               | Defence mini-site (same pattern)  |
| `/engineering/*`           | Engineering mini-site             |
| `/nursing/*`               | Nursing mini-site                 |
| `/degree/*`                | Degree mini-site                  |
| `/junior/*`                | Junior mini-site                  |
| `/medical/*`               | Medical Sciences mini-site        |
| `/*`                       | 404 Not Found                     |

---

## Architecture

```
src/
├── App.jsx                         ← Root router (react-router-dom only)
├── BranchRouter.jsx                ← Reads :branchSlug, lazy-loads branch
├── main.jsx                        ← Entry point (unchanged)
│
├── layouts/
│   ├── MainLayout.jsx              ← Main site: Navbar + Outlet + Footer
│   └── BranchLayout.jsx           ← Branch shell: themed navbar + footer
│
├── pages/
│   ├── Home.jsx                    ← Re-exports routes/home
│   └── NotFound.jsx               ← 404 page
│
├── routes/                         ← Main site pages (cleaned)
│   ├── home.jsx
│   ├── about.jsx
│   ├── branches.jsx
│   ├── courses.jsx
│   ├── admissions.jsx
│   ├── facilities.jsx
│   ├── gallery.jsx
│   └── contact.jsx
│
├── branches/
│   ├── shared/                     ← Page templates used by all branches
│   │   ├── BranchHomePage.jsx
│   │   ├── BranchCoursesPage.jsx
│   │   ├── BranchFacultyPage.jsx
│   │   ├── BranchFacilitiesPage.jsx
│   │   ├── BranchPlacementsPage.jsx
│   │   └── BranchContactPage.jsx
│   │
│   ├── paramedical/BranchApp.jsx  ← Theme: deep blue + gold
│   ├── defence/BranchApp.jsx      ← Theme: dark green + gold
│   ├── engineering/BranchApp.jsx  ← Theme: dark navy + red
│   ├── nursing/BranchApp.jsx      ← Theme: navy + cyan
│   ├── degree/BranchApp.jsx       ← Theme: purple + orange
│   ├── junior/BranchApp.jsx       ← Theme: teal + green
│   └── medical/BranchApp.jsx      ← Theme: dark red + red
│
├── components/                     ← Shared UI (all fixed to RRD Links)
│   ├── Navbar.jsx                  ← Fixed NavLink imports
│   ├── BranchCard.jsx             ← Fixed: Link to="/{urlSlug}"
│   ├── Footer.jsx
│   ├── CTASection.jsx
│   └── ...
│
└── data/
    ├── branches.js                 ← Branch data (unchanged)
    ├── courses.js
    └── site.js
```

## Adding a New Branch

1. Add entry to `src/data/branches.js`
2. Add entry to `BRANCH_MAP` in `src/BranchRouter.jsx`
3. Create `src/branches/{slug}/BranchApp.jsx` (copy any existing one)
4. Done — routing works automatically

## Build

```bash
npm run build
```

Each branch is code-split into its own JS chunk. Users only download
the branch JS when they actually navigate to it.
