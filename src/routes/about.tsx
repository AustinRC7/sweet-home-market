import { createFileRoute, redirect } from "@tanstack/react-router";

// Keep existing bookmarks working after merging visit details into Home.
export const Route = createFileRoute("/about")({
  beforeLoad: () => { throw redirect({ to: "/", hash: "visit", replace: true }); },
});
