import { HeadContent, Link, Outlet, createRootRoute } from "@tanstack/react-router";
import { css } from "@owntone/styled-system/css";
import { button } from "@owntone/styled-system/recipes";

export const Route = createRootRoute({
  head: () => ({ meta: [{ title: "Owntone" }] }),
  component: RootLayout,
  notFoundComponent: NotFound,
});

function RootLayout() {
  return (
    <>
      <HeadContent />
      <Outlet />
    </>
  );
}

function NotFound() {
  return (
    <main
      data-theme="dark"
      className={css({
        minH: "100vh",
        bg: "bg.session",
        color: "text.primary",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "24",
        px: "20",
        textAlign: "center",
      })}
    >
      <h1 className={css({ textStyle: "largeTitle" })}>Page not found</h1>
      <p className={css({ textStyle: "body", color: "text.secondary" })}>
        This page has drifted off-key.
      </p>
      <Link to="/" className={button({ variant: "prominent", size: "lg" })}>
        Back to Owntone
      </Link>
    </main>
  );
}
