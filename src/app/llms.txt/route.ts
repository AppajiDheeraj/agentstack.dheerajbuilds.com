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
    "> A curated directory of tools for building with AI.",
    "",
    ...sections,
  ].join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
