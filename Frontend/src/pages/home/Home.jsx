import {
  ArrowRight,
  ArrowUpRight,
  FolderKanban,
  Search,
  Sparkles,
  Users,
} from "lucide-react";

import { Link } from "react-router-dom";

import DeveloperCard from "../../components/user/DeveloperCard.jsx";
import ProfileSkeleton from "../../components/profile/ProfileSkeleton.jsx";

import useAuth from "../../hooks/useAuth.js";
import useDevelopers from "../../hooks/useDevelopers.js";

import { gsap, useGSAP } from "../../lib/gsap.js";

export default function Home() {
  const { user } = useAuth();

  const { developers, loading, error } = useDevelopers();

  const firstName = user?.name?.split(" ")[0] || "Developer";

  const developerPreview = developers
    .filter((developer) => developer._id !== user?._id)
    .slice(0, 3);

  useGSAP(() => {
    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) return;

    gsap.from(".home-intro", {
      opacity: 0,
      y: 14,
      duration: 0.55,
      ease: "power3.out",
    });

    gsap.from(".quick-action", {
      opacity: 0,
      y: 14,
      stagger: 0.08,
      duration: 0.45,
      delay: 0.12,
      ease: "power3.out",
      clearProps: "transform",
    });

    gsap.from(".home-discovery", {
      opacity: 0,
      y: 12,
      duration: 0.45,
      delay: 0.2,
      ease: "power2.out",
    });
  }, []);

  return (
    <div className="workspace-home-page space-y-9">
      <header className="home-intro workspace-home-hero relative isolate overflow-hidden rounded-[28px] border border-border p-6 sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-violet-500/15 blur-[90px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-cyan-400/10 blur-[90px]"
        />

        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-500/10 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-brand-400">
              <Sparkles size={14} />
              YOUR WORKSPACE
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-heading sm:text-4xl lg:text-[42px]">
              Welcome back, {firstName}.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Your next collaboration starts here. Discover developers, bring
              your ideas into projects and find the right people to build with.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/developers"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-950/20 transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                Explore developers
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/projects"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface/70 px-5 text-sm font-semibold text-heading transition-colors hover:bg-surface"
              >
                View my projects
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="hidden shrink-0 rounded-2xl border border-white/10 bg-black/10 p-5 backdrop-blur-md sm:block lg:min-w-52">
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
              Workspace active
            </div>

            <p className="mt-3 text-2xl font-bold text-heading">Let's build.</p>

            <p className="mt-1 text-xs text-muted">
              Discover · Connect · Create
            </p>
          </div>
        </div>
      </header>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-400">
              Get started
            </p>

            <h2 className="mt-1.5 text-xl font-bold text-heading">
              Quick actions
            </h2>

            <p className="mt-1 text-sm text-muted">
              Jump straight into your workspace.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <QuickAction
            to="/developers"
            icon={Users}
            index="01"
            title="Find developers"
            description="Discover people with the skills and experience your idea needs."
            action="Explore community"
          />

          <QuickAction
            to="/projects"
            icon={FolderKanban}
            index="02"
            title="My projects"
            description="Organize your private workspaces and manage collaboration."
            action="Open projects"
          />

          <QuickAction
            to="/recruitments"
            icon={Search}
            index="03"
            title="Recruitments"
            description="Explore opportunities and connect with project teams."
            action="Find opportunities"
          />
        </div>
      </section>

      <section className="home-discovery space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-400">
              Community
            </p>

            <h2 className="mt-1.5 text-xl font-bold text-heading">
              Discover developers
            </h2>

            <p className="mt-1 text-sm text-muted">
              Meet developers who could help bring your ideas to life.
            </p>
          </div>

          <Link
            to="/developers"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-400 transition-colors hover:text-brand-300"
          >
            View all developers
            <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <ProfileSkeleton cards={3} />
        ) : error ? (
          <div className="workspace-state-panel rounded-2xl border border-border bg-surface p-7">
            <p className="font-semibold text-heading">
              Developer discovery is temporarily unavailable.
            </p>

            <p className="mt-2 text-sm leading-6 text-muted">
              Please try again later.
            </p>

            <Link
              to="/developers"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-400"
            >
              Open developer directory
              <ArrowRight size={15} />
            </Link>
          </div>
        ) : developerPreview.length === 0 ? (
          <div className="workspace-state-panel rounded-2xl border border-dashed border-border bg-surface/50 px-6 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/10">
              <Users size={25} className="text-brand-400" />
            </div>

            <h3 className="mt-4 font-semibold text-heading">
              Your community is growing
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
              There are no other developer profiles to preview right now.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {developerPreview.map((developer) => (
              <DeveloperCard key={developer._id} developer={developer} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function QuickAction({ to, icon: Icon, index, title, description, action }) {
  return (
    <Link
      to={to}
      className="quick-action workspace-action-card group relative flex min-h-56 flex-col overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-1 hover:border-brand-500/35 hover:shadow-xl hover:shadow-black/10 sm:p-6"
    >
      <span className="absolute right-5 top-4 text-xs font-bold tracking-widest text-muted/50">
        {index}
      </span>

      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/10 text-brand-400 transition-transform duration-200 group-hover:scale-105">
        <Icon size={21} />
      </div>

      <h3 className="mt-5 text-base font-bold text-heading">{title}</h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
        {description}
      </p>

      <div className="mt-auto flex items-center justify-between pt-5">
        <span className="text-xs font-semibold text-brand-400">{action}</span>

        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted transition-all group-hover:border-brand-500/30 group-hover:bg-brand-500/10 group-hover:text-brand-400">
          <ArrowRight size={16} />
        </span>
      </div>
    </Link>
  );
}
