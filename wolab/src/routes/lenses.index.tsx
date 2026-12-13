import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/lenses/")({
  beforeLoad: () => {
    throw redirect({ to: "/platforms", statusCode: 301 });
  },
});
