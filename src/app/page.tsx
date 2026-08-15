import ThemePreferences from "./theme-preferences";
import { categories, type Tool } from "./tools";

const toolCount = categories.reduce(
  (total, category) => total + category.columns.reduce((count, column) => count + column.length, 0),
  0,
);

function categoryId(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function logoUrl(url: string) {
  const { hostname, pathname } = new URL(url);
  const path = pathname.split("/").filter(Boolean);

  if (hostname.endsWith(".github.io")) {
    return `https://github.com/${encodeURIComponent(hostname.split(".")[0])}.png?size=32`;
  }

  return hostname === "github.com" &&
    path.length > 1 &&
    path[0] !== "features" &&
    path[0] !== "marketplace"
    ? `https://github.com/${encodeURIComponent(path[0])}.png?size=32`
    : `https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(`https://${hostname}`)}&sz=32`;
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function ToolLink({ tool: [name, url] }: { tool: Tool }) {
  return (
    <a className="tool" href={url} target="_blank" rel="noreferrer">
      <span className="favicon" aria-hidden="true">
        {/* The reference also resolves each site's live favicon at runtime. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoUrl(url)}
          alt=""
          width="32"
          height="32"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
        <ExternalIcon />
      </span>
      {name}
    </a>
  );
}

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "AI Engineering Tools",
    description: `A curated directory of ${toolCount} tools for building, shipping, and operating AI products.`,
    url: "https://agentstack.dheerajbuilds.com/",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: toolCount,
      itemListElement: categories.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.title,
        url: `https://agentstack.dheerajbuilds.com/#${categoryId(category.title)}`,
      })),
    },
  };

  return (
    <div className="page">
      <header className="header">
        <h1>AI Engineering Tools</h1>
        <p>
          AI Engineering Tools is a curated directory of {toolCount} frameworks, agents, local model
          runtimes, evaluation platforms, memory systems, skills, and developer utilities. Browse{" "}
          {categories.length} focused categories to find the building blocks used to design, ship, and
          operate modern AI products.
        </p>
      </header>

      <main className="grid">
        {categories.map((category) => (
          <section
            className="category"
            data-wide={category.wide || undefined}
            id={categoryId(category.title)}
            key={category.title}
          >
            <h2>{category.title}</h2>
            {category.columns.map((column, index) => (
              <div className="column" key={index}>
                {column.map((tool) => <ToolLink tool={tool} key={tool[0]} />)}
              </div>
            ))}
          </section>
        ))}
      </main>

      <footer className="footer">
        <div className="copy">
          <span>© 2026</span>
          <span>
            Curated by{" "}
            <a className="curator" href="https://x.com/AppajiDheeraj" target="_blank" rel="noreferrer">
              <span className="favicon" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/profile-photo.png" alt="" />
                <ExternalIcon />
              </span>
              Dheeraj
            </a>
          </span>
        </div>
        <ThemePreferences />
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
