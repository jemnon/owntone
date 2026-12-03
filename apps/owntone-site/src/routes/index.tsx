import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <h1>Owntone</h1>
      <p>Welcome to owntone.app.</p>
    </main>
  );
}
