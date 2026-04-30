import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-8xl font-bold text-gradient-gold"
        >
          404
        </motion.h1>
        <h2 className="mt-4 font-display text-2xl font-bold text-navy heading-uppercase">
          Page Not Found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gradient-gold text-navy font-semibold px-6 py-3 rounded-full"
          >
            Go Home
          </Link>
          <Link
            to="/branches"
            className="inline-flex items-center justify-center border border-border text-navy font-semibold px-6 py-3 rounded-full hover:bg-secondary transition"
          >
            Browse Branches
          </Link>
        </div>
      </div>
    </div>
  );
}
