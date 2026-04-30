/**
 * BranchApp.jsx — MLT (Medical Lab Technology) Branch
 * URL: /mlt/*
 *
 * This is the root component for the MLT mini-site.
 * It owns its sub-routes and wraps them in BranchLayout.
 */
import { Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { BranchLayout } from "../../layouts/BranchLayout";
import { getBranchBySlug } from "../../data/branches";

// ── Shared page templates (lazy loaded per navigation) ──────────────────────
const HomePage      = lazy(() => import("../../branches/shared/BranchHomePage"));
const CoursesPage   = lazy(() => import("../../branches/shared/BranchCoursesPage"));
const FacultyPage   = lazy(() => import("../../branches/shared/BranchFacultyPage"));
const FacilitiesPage= lazy(() => import("../../branches/shared/BranchFacilitiesPage"));
const PlacementsPage= lazy(() => import("../../branches/shared/BranchPlacementsPage"));
const ContactPage   = lazy(() => import("../../branches/shared/BranchContactPage"));

// ── Branch-specific theme (Medical Lab Technology - Healthcare Blue/Green) ──
const THEME = {
  primary: "#0D4C92",  // Professional medical blue
  accent:  "#06FFA5",  // Medical technology green
  navBg:   "rgba(255,255,255,0.95)",
};

function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="w-8 h-8 rounded-full border-4 border-t-transparent animate-spin"
        style={{ borderColor: "#06FFA5", borderTopColor: "transparent" }} />
    </div>
  );
}

function withSuspense(Component) {
  return (props) => (
    <Suspense fallback={<Loading />}>
      <Component {...props} />
    </Suspense>
  );
}

const branch = getBranchBySlug("sri-rama-medical");

const Home       = withSuspense(HomePage);
const Courses    = withSuspense(CoursesPage);
const Faculty    = withSuspense(FacultyPage);
const Facilities = withSuspense(FacilitiesPage);
const Placements = withSuspense(PlacementsPage);
const Contact    = withSuspense(ContactPage);

export default function MLTApp() {
  return (
    <BranchLayout theme={THEME} branch={branch}>
      <Routes>
        <Route index                element={<Home       branch={branch} theme={THEME} />} />
        <Route path="courses"       element={<Courses    branch={branch} theme={THEME} />} />
        <Route path="faculty"       element={<Faculty    branch={branch} theme={THEME} />} />
        <Route path="facilities"    element={<Facilities branch={branch} theme={THEME} />} />
        <Route path="placements"    element={<Placements branch={branch} theme={THEME} />} />
        <Route path="contact"       element={<Contact    branch={branch} theme={THEME} />} />

        {/* Redirect old routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BranchLayout>
  );
}