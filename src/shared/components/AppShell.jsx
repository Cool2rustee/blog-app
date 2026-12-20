import { Suspense, useEffect, useRef } from "react";
import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { BookOpen, PenLine } from "lucide-react";
import { AppLink, useRouting } from "../routing.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";
import PageLoader from "./PageLoader.jsx";

// Page frame shared by both routers: header, footer, and the Suspense + Error Boundary
// that wrap whichever page is showing (`children`).
export default function AppShell({ children }) {
  const { name, alt, usePathname } = useRouting();
  const pathname = usePathname();
  const mainRef = useRef(null);
  const isFirstRender = useRef(true);

  // After navigating, move focus to the content so keyboard / screen reader users start there.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    mainRef.current?.focus();
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only rounded-md bg-white px-4 py-2 font-semibold focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10">
        Skip to content
      </a>

      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <AppLink to="/" className="flex items-center gap-2 font-serif text-xl font-bold text-indigo-900">
            <BookOpen aria-hidden="true" /> The Blog
          </AppLink>
          <nav aria-label="Main" className="flex items-center gap-2">
            <AppLink to="/" className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-zinc-100">
              Home
            </AppLink>
            <AppLink to="/posts/new" className="btn btn-primary">
              <PenLine size={16} aria-hidden="true" /> Write a post
            </AppLink>
          </nav>
        </div>
      </header>

      <main id="main" ref={mainRef} tabIndex={-1} className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 outline-none">
        <QueryErrorResetBoundary>
          {({ reset }) => (
            <ErrorBoundary resetKey={pathname} onReset={reset}>
              <Suspense fallback={<PageLoader />}>{children}</Suspense>
            </ErrorBoundary>
          )}
        </QueryErrorResetBoundary>
      </main>

      <footer className="border-t border-zinc-200 bg-white py-4 text-center text-sm text-zinc-700">
        Built with {name} &bull;{" "}
        <a href={alt.href} className="font-semibold text-indigo-900 underline">
          {alt.label}
        </a>
      </footer>
    </div>
  );
}
