import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// The site has two entry points: "/" (React Router) and "/tanstack/" (TanStack Router).
// This makes refreshing a deep link like /tanstack/posts/1 work in dev and preview too.
const tanstackFallback = () => {
  const middleware = (req, _res, next) => {
    const path = (req.url ?? "").split("?")[0];
    if (path.startsWith("/tanstack/") && !path.includes(".")) req.url = "/tanstack/index.html";
    next();
  };
  return {
    name: "tanstack-spa-fallback",
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
};

export default defineConfig({
  plugins: [react(), tailwindcss(), tanstackFallback()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        tanstack: fileURLToPath(new URL("./tanstack/index.html", import.meta.url)),
      },
    },
  },
});
