import { createBrowserRouter, Link, Outlet, useLocation, useNavigate, useParams } from "react-router";
import AppShell from "../shared/components/AppShell.jsx";
import { CreatePostPage, HomePage, NotFoundPage, PostDetailPage } from "../shared/pages/lazy.js";

export const routing = {
  name: "React Router",
  alt: { label: "See the TanStack Router version", href: "/tanstack/" },
  Link,
  useAppNavigate: () => {
    const navigate = useNavigate();
    return (to) => navigate(to);
  },
  usePathname: () => useLocation().pathname,
};

const RootLayout = () => (
  <AppShell>
    <Outlet />
  </AppShell>
);

// Reads the :id from the URL and passes it to the shared page.
const PostRoute = () => <PostDetailPage id={useParams().id} />;

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "posts/new", element: <CreatePostPage /> },
      { path: "posts/:id", element: <PostRoute /> },
      { path: "*", element: <NotFoundPage /> }, // any unknown URL
    ],
  },
]);
