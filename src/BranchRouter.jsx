/**
 * BranchRouter.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Central dispatcher. Reads /:branchSlug from the URL and lazy-loads the
 * matching branch module. Each branch exports a <BranchApp> that owns its
 * own layout + sub-routes.
 *
 * Adding a new branch = add one entry to BRANCH_MAP.
 */

import { lazy, Suspense } from "react";
import { useParams, Navigate } from "react-router-dom";

// ─── Branch module registry ─────────────────────────────────────────────────
// Key   = URL segment (/:branchSlug)
// Value = lazy import of the branch's root component
const BRANCH_MAP = {
  // New routing structure (ID-based)
  paramedical: lazy(() => import("./branches/paramedical/BranchApp")),
  defence:     lazy(() => import("./branches/defence/BranchApp")),
  engineering: lazy(() => import("./branches/engineering/BranchApp")),
  nursing:     lazy(() => import("./branches/nursing/BranchApp")),
  junior:      lazy(() => import("./branches/junior/BranchApp")),
  mlt:         lazy(() => import("./branches/mlt/BranchApp")), // Dedicated MLT branch
  
  // New branches mapped to existing folders
  iitneet:     lazy(() => import("./branches/junior/BranchApp")), // IIT-JEE/NEET shares junior college structure
  
  // Legacy routes for backward compatibility
  degree:      lazy(() => import("./branches/degree/BranchApp")),
  medical:     lazy(() => import("./branches/medical/BranchApp")),
};

// Fallback while a branch chunk is streaming in
function BranchSuspenseFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center space-y-3">
        <div className="mx-auto w-12 h-12 rounded-full border-4 border-gold border-t-transparent animate-spin" />
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    </div>
  );
}

export default function BranchRouter() {
  const { branchSlug } = useParams();

  const BranchApp = BRANCH_MAP[branchSlug];

  // Unknown branch → 404
  if (!BranchApp) {
    return <Navigate to="/404" replace />;
  }

  return (
    <Suspense fallback={<BranchSuspenseFallback />}>
      <BranchApp />
    </Suspense>
  );
}
