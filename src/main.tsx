import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import "./assets/css/main.css";
// Import the generated route tree
import { routeTree } from "./routeTree.gen";

// Create a new router instance
const router = createRouter({
  routeTree,
  defaultNotFoundComponent: () => <div>Not Found</div>,
  defaultPreload: "intent",
});

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
    <TanStackRouterDevtools position="bottom-right" router={router} />
  </StrictMode>
);
