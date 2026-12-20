import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  Outlet,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import AppShell from "../shared/components/AppShell.jsx";
import { ErrorFallback } from "../shared/components/ErrorBoundary.jsx";
import PageLoader from "../shared/components/PageLoader.jsx";
import { CreatePostPage, HomePage, NotFoundPage, PostDetailPage } from "../shared/pages/lazy.js";

export const routing = {
  name: "TanStack Router",
  alt: { label: "See the React Router version", href: "/" },
  Link,
  useAppNavigate: () => {
    const navigate = useNavigate();
    return (to) => navigate({ to });
  },
  usePathname: () => useLocation({ select: (location) => location.pathname }),
};

const rootRoute = createRootRoute({
  component: () => (
    <AppShell>
      <Outlet />
    </AppShell>
  ),
  notFoundComponent: NotFoundPage, // any unknown URL
});

const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: "/", component: HomePage });
const createRoute_ = createRoute({ getParentRoute: () => rootRoute, path: "posts/new", component: CreatePostPage });
const postRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "posts/$id",
  // Reads the $id from the URL and passes it to the shared page.
  component: () => <PostDetailPage id={postRoute.useParams().id} />,
});

// TanStack Router puts its own error boundary around every route, so we point it at the
// same ErrorFallback used by the shared Error Boundary.
function RouteError({ error, reset }) {
  const queryReset = useQueryErrorResetBoundary().reset;
  return (
    <ErrorFallback
      error={error}
      onRetry={() => {
        queryReset();
        reset();
      }}
    />
  );
}

export const router = createRouter({
  routeTree: rootRoute.addChildren([homeRoute, createRoute_, postRoute]),
  basepath: "/tanstack", // this version of the site lives at /tanstack/
  defaultErrorComponent: RouteError,
  defaultPendingComponent: PageLoader,
  defaultPendingMs: 0,
});
