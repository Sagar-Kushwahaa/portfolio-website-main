import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navigation = [
  ["home", "Home"],
  ["about", "About"],
  ["experience", "Experience"],
  ["education", "Education"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur dark:border-gray-700 dark:bg-gray-900/95">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <a
          href="#home"
          className="shrink-0 font-semibold text-gray-900 dark:text-white sm:text-lg"
          onClick={() => setMobileMenuOpen(false)}
        >
          Sagar Kushwaha
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm font-medium lg:flex">
          {navigation.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="text-gray-700 hover:text-red-700 dark:text-gray-300 dark:hover:text-red-400">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            className="rounded-md p-2 lg:hidden"
            aria-label={mobileMenuOpen ? "Close main menu" : "Open main menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!mobileMenuOpen}
        className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-gray-200 px-4 py-2 dark:border-gray-700 lg:hidden"
      >
        {navigation.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className="block rounded-md px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            onClick={() => setMobileMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;
