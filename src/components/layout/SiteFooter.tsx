import { CONTACT_LINKS, SITE } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer deferred-section">
      <div className="section-inner">
        <h2 className="t-section-heading">Get in touch</h2>
        <p className="t-body" style={{ marginTop: "0.875rem", color: "var(--paper-ink-muted)" }}>
          Open for software engineering, data analytics, and business intelligence internships.
        </p>

        <ul className="footer-links">
          {CONTACT_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="footer-link"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="footer-bottom t-meta">
          <span className="t-pixel-wordmark">{SITE.wordmark}</span>
          <span>Bogor / Jakarta, Indonesia</span>
        </div>
      </div>
    </footer>
  );
}
