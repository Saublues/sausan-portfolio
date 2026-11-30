import { NavLinks } from "./NavLinks";
import { PixelWordmark } from "./PixelWordmark";

export function Navbar() {
  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to content
      </a>
      <PixelWordmark />
      <NavLinks />
    </header>
  );
}
