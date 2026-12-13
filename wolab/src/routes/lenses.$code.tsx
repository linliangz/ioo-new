import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/lenses/$code")({
  beforeLoad: () => {
    throw redirect({ to: "/platforms", statusCode: 301 });
  },
});
