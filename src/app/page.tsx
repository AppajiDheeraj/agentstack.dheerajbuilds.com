import ThemePreferences from "./theme-preferences";
import { categories, type Tool } from "./tools";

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
          src={`https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(url)}&sz=32`}
          alt=""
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
  return (
    <div className="page">
      <header className="header">
        <h1>Design Engineer Tools</h1>
        <p>A list of useful tools for web-focused design engineers.</p>
      </header>

      <main className="grid">
        {categories.map((category) => (
          <section className="category" data-wide={category.wide || undefined} key={category.title}>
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
    </div>
  );
}
