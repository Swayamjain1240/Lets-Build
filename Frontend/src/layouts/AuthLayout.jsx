import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Code2,
  Users,
  MessageSquare,
  Sparkles,
} from "lucide-react";

import LandingNetworkScene from "../three/LandingNetworkScene.jsx";
import ThemeToggle from "../components/common/ThemeToggle.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const AuthLayout = ({
  children,
  title,
  description,
  showThemeToggle = true,
  compact = false,
}) => {
  const { theme } = useTheme();

  const logoSrc =
    theme === "dark"
      ? "/lets-build-wordmark-dark.svg"
      : "/lets-build-wordmark.svg";

  return (
    <main className="marketing-scope grid min-h-screen bg-background text-body lg:grid-cols-[1.02fr_0.98fr]">
      <section
        aria-label="Let's Build introduction"
        className="relative isolate hidden min-h-screen overflow-hidden border-r border-border-soft bg-surface-soft lg:flex lg:flex-col lg:justify-between lg:p-10 xl:p-14"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

          <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

          <div className="absolute inset-0 opacity-60">
            <LandingNetworkScene />
          </div>

          <div className="absolute inset-0 bg-gradient-to-br from-background/20 via-transparent to-background/60" />
        </div>

        <div className="relative z-10">
          <Link
            to="/"
            aria-label="Let's Build home"
            className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            <img
              src={logoSrc}
              alt="Let's Build"
              className="h-10 w-auto max-w-[190px] object-contain"
              draggable="false"
            />
          </Link>
        </div>

        <div className="relative z-10 my-12 max-w-xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-brand-400">
            <Sparkles size={14} />
            Built for developers who build
          </div>

          <h2 className="text-4xl font-bold leading-[1.12] tracking-[-0.045em] text-heading xl:text-5xl">
            Great products rarely start with one person.
            <span className="mt-2 block bg-gradient-to-r from-cyan-500 via-blue-500 to-teal-500 bg-clip-text text-transparent">
              They start with the right people.
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-muted">
            Discover developers, explore project opportunities, find compatible
            collaborators and create teams around meaningful ideas.
          </p>

          <div className="mt-10 grid max-w-lg grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border bg-surface/80 p-4 backdrop-blur-md">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500">
                <Code2 size={19} />
              </div>

              <p className="mt-3 text-sm font-semibold text-heading">
                Discover skills
              </p>

              <p className="mt-1 text-xs leading-5 text-muted">
                Connect through technical interests and experience.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface/80 p-4 backdrop-blur-md">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                <BrainCircuit size={19} />
              </div>

              <p className="mt-3 text-sm font-semibold text-heading">
                Find matches
              </p>

              <p className="mt-1 text-xs leading-5 text-muted">
                Explore intelligent developer and project recommendations.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface/80 p-4 backdrop-blur-md">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/10 text-teal-500">
                <Users size={19} />
              </div>

              <p className="mt-3 text-sm font-semibold text-heading">
                Build teams
              </p>

              <p className="mt-1 text-xs leading-5 text-muted">
                Bring people together around shared projects.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface/80 p-4 backdrop-blur-md">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                <MessageSquare size={19} />
              </div>

              <p className="mt-3 text-sm font-semibold text-heading">
                Collaborate
              </p>

              <p className="mt-1 text-xs leading-5 text-muted">
                Stay connected through team conversations and notifications.
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4 border-t border-border-soft pt-5">
          <p className="text-xs text-muted">Developer collaboration platform</p>

          <div className="flex items-center gap-2 text-xs font-medium text-muted">
            <span>Discover</span>
            <ArrowRight size={12} />
            <span>Connect</span>
            <ArrowRight size={12} />
            <span>Build</span>
          </div>
        </div>
      </section>

      <section
        className={`relative flex min-h-screen flex-col px-5 sm:px-8 lg:px-10 xl:px-14 ${
          compact ? "py-4 lg:py-5" : "py-6 sm:py-8"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[520px] flex-1 flex-col">
          <header className="flex items-center justify-between gap-4">
            <Link
              to="/"
              aria-label="Let's Build home"
              className="inline-flex rounded-lg lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              <img
                src={logoSrc}
                alt="Let's Build"
                className="h-9 w-auto max-w-[160px] object-contain"
                draggable="false"
              />
            </Link>

            {showThemeToggle && (
              <div className="ml-auto flex items-center">
                <ThemeToggle />
              </div>
            )}
          </header>

          <div
            className={`my-auto w-full ${
              compact ? "py-3 sm:py-4 lg:py-5" : "py-12 lg:py-16"
            }`}
          >
            <Link
              to="/"
              className={`inline-flex items-center gap-2 rounded-lg text-sm font-medium text-muted transition-colors duration-200 hover:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 ${
                compact ? "mb-4" : "mb-9"
              }`}
            >
              <ArrowLeft size={16} />
              Back to home
            </Link>

            <div className={compact ? "mb-5" : "mb-9"}>
              <h1 className="text-3xl font-bold tracking-[-0.04em] text-heading sm:text-4xl">
                {title}
              </h1>

              <p className="mt-3 max-w-md text-sm leading-7 text-muted sm:text-base">
                {description}
              </p>
            </div>

            {children}
          </div>

          <footer
            className={`border-t border-border-soft text-center sm:text-left ${
              compact ? "py-3" : "py-5"
            }`}
          >
            <p className="text-xs leading-6 text-muted">
              Built for developers who want to discover, connect and build
              together.
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
};

export default AuthLayout;
