import React, { useState } from "react";
import Logo from "../assets/Logo.png";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [mobileMenuOpen, setmMobileMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 dark:bg-gray-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/60 px-4 lg:px-0 transition-colors duration-200">
      <div className=" max-w-7xl mx-auto flex h-14 items-center">
        <div className="md:mr-4 flex justify-between w-full">
          <a href="/" className="mr-6 flex items-center space-x-2">
            <img src={Logo} alt="" className="w-48" />
          </a>
          <nav className="md:flex hidden items-center space-x-6 text-lg font-medium">
            <a href="#home" className="transition-colors hover:text-red-500 text-gray-700 dark:text-gray-300 dark:hover:text-red-400">
              Home
            </a>
            <a href="#about" className="transition-colors hover:text-red-500 text-gray-700 dark:text-gray-300 dark:hover:text-red-400">
             About
            </a>
            <a href="#skills" className="transition-colors hover:text-red-500 text-gray-700 dark:text-gray-300 dark:hover:text-red-400">
             Skills
            </a>
            <a href="#projects" className="transition-colors hover:text-red-500 text-gray-700 dark:text-gray-300 dark:hover:text-red-400">
              Projects
            </a>
            <a href="#education" className="transition-colors hover:text-red-500 text-gray-700 dark:text-gray-300 dark:hover:text-red-400">
              Education
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-red-500 text-gray-700 dark:text-gray-300 dark:hover:text-red-400"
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
        <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-700">
          <div className="space-y-1 px-2 pb-3 pt-2">
          <a href="#home" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white">
              Home
            </a>
            <a href="#about" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white">
              About
            </a>
            <a href="#skills" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white">
              Skills
            </a>
            <a
              href="#projects"
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
            >
              Projects
            </a>
            <a
              href="#education"
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
            >
              Education
            </a>
            <a
              href="#contact"
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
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
