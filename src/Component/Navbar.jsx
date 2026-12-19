import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { profile, sections } from "../content/portfolio";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      const choice = document.documentElement.dataset.theme;
      setDark(choice ? choice === "dark" : preference.matches);
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  function toggle() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // The chosen theme still applies when storage is unavailable.
    }
    setDark(!dark);
  }

  return (
    <button type="button" className="icon-button theme-control" aria-label="Dark mode" aria-pressed={dark} onClick={toggle}>
      <Moon className="theme-moon" size={18} aria-hidden="true" />
      <Sun className="theme-sun" size={19} aria-hidden="true" />
    </button>
  );
}

function NavigationLinks({ onNavigate }) {
  return sections.map(({ id, label }) => (
    <a href={`#${id}`} key={id} onClick={onNavigate}>{label}</a>
  ));
}

export default function Navbar() {
  const menu = useRef(null);
  const toggle = useRef(null);

  function navigate(event) {
    menu.current.open = false;
    const target = document.getElementById(event.currentTarget.hash.slice(1));
    target?.focus({ preventScroll: true });
  }

  function closeOnEscape(event) {
    if (event.key !== "Escape" || !menu.current.open) return;
    event.preventDefault();
    menu.current.open = false;
    toggle.current.focus();
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="wordmark">{profile.shortName}</a>
        <nav aria-label="Main" className="desktop-nav"><NavigationLinks /></nav>
        <div className="header-tools">
          <ThemeToggle />
          <details className="mobile-menu" ref={menu} onKeyDown={closeOnEscape}>
            <summary className="icon-button" ref={toggle}>
              <span className="sr-only">Menu</span>
              <Menu className="menu-open-icon" size={22} aria-hidden="true" />
              <X className="menu-close-icon" size={22} aria-hidden="true" />
            </summary>
            <nav aria-label="Mobile" className="mobile-nav"><NavigationLinks onNavigate={navigate} /></nav>
          </details>
        </div>
      </div>
    </header>
  );
}
