import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/lighting")({
  beforeLoad: () => {
    throw redirect({ to: "/platforms", statusCode: 301 });
  },
});
