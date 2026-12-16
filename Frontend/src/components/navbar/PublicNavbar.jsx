import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowRight, ChevronRight } from "lucide-react";

import ThemeToggle from "../common/ThemeToggle.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";

const PublicNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme } = useTheme();

  const logoSrc =
    theme === "dark"
      ? "/lets-build-wordmark-dark.svg"
      : "/lets-build-wordmark.svg";

  const navLinks = [
    {
      label: "Features",
      sectionId: "features",
    },
    {
      label: "Discover",
      sectionId: "discovery",
    },
    {
      label: "How it works",
      sectionId: "how-it-works",
    },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleSectionNavigation = (sectionId) => {
    closeMenu();

    const target = document.getElementById(sectionId);

    if (!target) return;

    const headerOffset = 88;

    const targetPosition =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;

    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-border-soft/80 bg-background/85 shadow-sm shadow-black/[0.02] backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8"
      >
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="Let's Build home"
          className="group flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <img
            src={logoSrc}
            alt="Let's Build"
            className="h-9 w-auto max-w-[170px] object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            draggable="false"
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleSectionNavigation(item.sectionId)}
              className="group relative rounded-md py-2 text-sm font-medium text-muted transition-colors duration-200 hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              {item.label}

              <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-brand-400 transition-all duration-200 group-hover:w-full" />
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />

          <Link
            to="/login"
            className="rounded-lg px-4 py-2.5 text-sm font-semibold text-body transition-colors duration-200 hover:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-700/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-lg hover:shadow-blue-700/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Get Started
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-body transition-all duration-200 hover:border-brand-500/30 hover:bg-surface-hover hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 md:hidden"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="public-mobile-navigation"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="public-mobile-navigation"
          className="border-t border-border-soft bg-background shadow-xl shadow-black/5 md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col px-5 py-5">
            <div className="space-y-1">
              {navLinks.map((item) => (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => handleSectionNavigation(item.sectionId)}
                  className="group flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm font-medium text-body transition-colors duration-200 hover:bg-surface-soft hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  {item.label}

                  <ChevronRight
                    size={16}
                    className="text-muted transition-transform duration-200 group-hover:translate-x-1"
                  />
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border-soft py-4">
              <div>
                <p className="text-sm font-semibold text-heading">Appearance</p>

                <p className="mt-1 text-xs text-muted">
                  Switch between light and dark mode.
                </p>
              </div>

              <ThemeToggle />
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-border-soft pt-4">
              <Link
                to="/login"
                onClick={closeMenu}
                className="flex min-h-11 items-center justify-center rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-body transition-colors duration-200 hover:bg-surface-hover hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                Login
              </Link>

              <Link
                to="/signup"
                onClick={closeMenu}
                className="group flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                Get Started
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default PublicNavbar;
