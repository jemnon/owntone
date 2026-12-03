import { Outlet, createRootRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: () => (
    <main>
      <h1>Page not found</h1>
    </main>
  ),
});

function RootLayout() {
  return (
    <>
      <SiteHeader />
      <Outlet />
    </>
  );
}
