import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, Suspense, lazy } from "react";

// ─── Main Site Layout ──────────────────────────────────────────────────────
import { MainLayout } from "./layouts/MainLayout";

// ─── Main Site Pages (eager) ───────────────────────────────────────────────
import Home from "./pages/Home";
import About from "./routes/about";
import Branches from "./routes/branches";
import Courses from "./routes/courses";
import Admissions from "./routes/admissions";
import Facilities from "./routes/facilities";
import Gallery from "./routes/gallery";
import Contact from "./routes/contact";
import NotFound from "./pages/NotFound";

// ─── Branch Router (lazy loaded) ────────────────────────────────────────────
const BranchRouter = lazy(() => import("./BranchRouter"));

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function BranchLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <div className="mx-auto mb-4 w-12 h-12 rounded-full border-4 border-gold border-t-transparent animate-spin" />
        <p className="text-sm text-muted-foreground font-medium">Loading branch…</p>
      </div>
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Main site - shared layout */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/branches" element={<PageWrapper><Branches /></PageWrapper>} />
            <Route path="/courses" element={<PageWrapper><Courses /></PageWrapper>} />
            <Route path="/admissions" element={<PageWrapper><Admissions /></PageWrapper>} />
            <Route path="/facilities" element={<PageWrapper><Facilities /></PageWrapper>} />
            <Route path="/gallery" element={<PageWrapper><Gallery /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
          </Route>

          {/* Branch mini-sites - each manages its own layout */}
          <Route
            path="/:branchSlug/*"
            element={
              <Suspense fallback={<BranchLoadingFallback />}>
                <BranchRouter />
              </Suspense>
            }
          />

          {/* 404 */}
          <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <AppRoutes />
    </BrowserRouter>
  );
}
