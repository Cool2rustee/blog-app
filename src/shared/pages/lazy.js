import { lazy } from "react";

// Each page becomes its own JavaScript file that downloads only when first visited.
// <Suspense> in AppShell shows a loader while that file arrives.
export const HomePage = lazy(() => import("./HomePage.jsx"));
export const PostDetailPage = lazy(() => import("./PostDetailPage.jsx"));
export const CreatePostPage = lazy(() => import("./CreatePostPage.jsx"));
export const NotFoundPage = lazy(() => import("./NotFoundPage.jsx"));
