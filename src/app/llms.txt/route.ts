import { categories } from "../tools";

export const dynamic = "force-static";

export function GET() {
  const sections = categories.flatMap((category) => [
    `## ${category.title}`,
    ...category.columns.flatMap((column) =>
      column.map(([name, url]) => `- [${name}](${url})`),
    ),
    "",
  ]);

  return new Response([
    "# AI Engineering Tools",
    "",
    "> A maintained directory of frameworks, agents, local model runtimes, evaluation platforms, memory systems, skills, and utilities for building AI products.",
    "",
    "Canonical site: https://agentstack.dheerajbuilds.com/",
    "",
    ...sections,
  ].join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
