import React, { useState } from "react";
import Logo from "../assets/Logo.png";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [mobileMenuOpen, setmMobileMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 lg:px-0 transition-colors duration-200">
      <div className=" max-w-7xl mx-auto flex h-14 items-center">
        <div className="md:mr-4 flex justify-between w-full">
          <a href="/" className="mr-6 flex items-center space-x-2">
            <img src={Logo} alt="" className="w-48" />
          </a>
          <nav className="md:flex hidden items-center space-x-6 text-lg font-medium">
            <a href="#home" className="transition-colors hover:text-destructive text-foreground">
              Home
            </a>
            <a href="#about" className="transition-colors hover:text-destructive text-foreground">
             About
            </a>
            <a href="#skills" className="transition-colors hover:text-destructive text-foreground">
             Skills
            </a>
            <a href="#projects" className="transition-colors hover:text-destructive text-foreground">
              Projects
            </a>
            <a href="#education" className="transition-colors hover:text-destructive text-foreground">
              Education
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-destructive text-foreground"
            >
              Contact
            </a>
          </nav>
          <ThemeToggle />
        </div>
        <button
          className="inline-flex items-center justify-center rounded-md md:hidden"
          onClick={() => setmMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="sr-only">Open main menu</span>
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="space-y-1 px-2 pb-3 pt-2">
          <a href="#home" className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground">
              Home
            </a>
            <a href="#about" className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground">
              About
            </a>
            <a href="#skills" className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground">
              Skills
            </a>
            <a
              href="#projects"
              className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
            >
              Projects
            </a>
            <a
              href="#education"
              className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
            >
              Education
            </a>
            <a
              href="#contact"
              className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
            >
              Contact
            </a>
            <div className="px-3 py-2">
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
