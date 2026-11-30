import Link from "next/link";
import { NAV_LINKS } from "@/data/site";

export function NavLinks() {
  return (
    <nav aria-label="Primary">
      <ul className="nav-list">
        {NAV_LINKS.map((item) => (
          <li key={item.label}>
            {item.external ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link t-nav"
              >
                {item.label}
              </a>
            ) : (
              <Link href={item.href} className="nav-link t-nav">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
