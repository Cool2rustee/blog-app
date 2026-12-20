import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { queryClient } from "../shared/queryClient.js";
import { RoutingProvider } from "../shared/routing.jsx";
import { router, routing } from "./router.jsx";
import "../shared/styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RoutingProvider value={routing}>
        <RouterProvider router={router} />
      </RoutingProvider>
    </QueryClientProvider>
  </StrictMode>,
);
