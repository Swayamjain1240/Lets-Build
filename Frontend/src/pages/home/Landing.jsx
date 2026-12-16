import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BrainCircuit,
  CheckCircle2,
  Code2,
  FolderKanban,
  GitBranch,
  MessageCircle,
  MessageSquare,
  Search,
  Send,
  Sparkles,
  UserPlus,
  UserRoundSearch,
  Users,
  Zap,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useRef } from "react";

import PublicNavbar from "../../components/navbar/PublicNavbar.jsx";
import LandingNetworkScene from "../../three/LandingNetworkScene.jsx";

import { gsap, useGSAP } from "../../lib/gsap.js";

/* ========================================
   LANDING PAGE CONTENT
======================================== */

const features = [
  {
    icon: UserRoundSearch,
    category: "DISCOVERY",
    title: "Discover Developers",
    description:
      "Find developers based on their skills, experience and collaboration interests.",
    iconStyle: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
    accent: "bg-cyan-500",
  },
  {
    icon: BrainCircuit,
    category: "INTELLIGENT MATCHING",
    title: "AI Skill Matching",
    description:
      "Get intelligent project and developer recommendations based on skill compatibility.",
    iconStyle: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    accent: "bg-blue-500",
  },
  {
    icon: Users,
    category: "TEAM BUILDING",
    title: "Build Your Team",
    description:
      "Send invitations, receive join requests and create the right team around your project.",
    iconStyle: "bg-teal-500/10 text-teal-500 border-teal-500/20",
    accent: "bg-teal-500",
  },
  {
    icon: MessageSquare,
    category: "COLLABORATION",
    title: "Collaborate in Real Time",
    description:
      "Connect with your teammates through realtime conversations and notifications.",
    iconStyle: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    accent: "bg-emerald-500",
  },
];

const steps = [
  {
    number: "01",
    icon: UserRoundSearch,
    title: "Create your profile",
    description: "Add your skills, experience and developer profile.",
  },
  {
    number: "02",
    icon: Search,
    title: "Discover opportunities",
    description: "Explore developers and public recruitment opportunities.",
  },
  {
    number: "03",
    icon: BrainCircuit,
    title: "Get AI recommendations",
    description:
      "Let the matching system identify relevant projects or developers.",
  },
  {
    number: "04",
    icon: Users,
    title: "Build together",
    description:
      "Form a team, communicate and turn ideas into working products.",
  },
];

/* ========================================
   REUSABLE LANDING COMPONENTS
======================================== */

const SectionHeading = ({ eyebrow, title, description, centered = false }) => {
  return (
    <div
      className={`
        max-w-2xl
        ${centered ? "mx-auto text-center" : ""}
      `}
    >
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-400">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-bold leading-tight tracking-[-0.035em] text-heading sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
};

/* ========================================
   HERO PRODUCT PREVIEW
   Illustrative UI — not live user data.
======================================== */

const HeroProductPreview = () => {
  return (
    <div className="hero-visual relative mx-auto w-full max-w-[650px]">
      {/* Ambient background */}

      <div
        className="
          absolute
          -inset-5
          rounded-[3rem]
          bg-gradient-to-br
          from-cyan-500/20
          via-blue-500/15
          to-teal-500/20
          blur-3xl
        "
      />

      {/* Main preview surface */}

      <div
        className="
          relative
          isolate
          min-h-[420px]
          overflow-hidden
          rounded-[2rem]
          border
          border-white/10
          bg-[#09172B]
          p-4
          text-white
          shadow-2xl
          shadow-blue-950/30
          sm:min-h-[490px]
          sm:p-5
        "
        role="img"
        aria-label="Illustrative preview of developer discovery, project opportunities and team collaboration"
      >
        {/* Network background */}

        <div className="absolute inset-0 hidden opacity-70 sm:block">
          <LandingNetworkScene />
        </div>

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-br
            from-[#087EF5]/10
            via-transparent
            to-[#00C7B7]/10
          "
        />

        {/* Preview content */}

        <div className="relative z-10">
          {/* Top bar */}

          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600">
                <GitBranch size={17} className="text-white" />
              </div>

              <div>
                <p className="text-sm font-semibold text-white">Let's Build</p>
                <p className="text-[10px] text-slate-400">
                  Developer collaboration
                </p>
              </div>
            </div>

            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-medium text-cyan-300">
              PRODUCT PREVIEW
            </span>
          </div>

          {/* Main preview heading */}

          <div className="mt-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
              Discover and connect
            </p>

            <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              The right people.
              <span className="block text-slate-300">
                Shared possibilities.
              </span>
            </h3>
          </div>

          {/* Search preview */}

          <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] px-3.5 py-3 backdrop-blur-md">
            <Search size={17} className="shrink-0 text-cyan-300" />

            <span className="text-xs text-slate-400 sm:text-sm">
              Search developers, skills or projects...
            </span>

            <div className="ml-auto hidden rounded-md border border-white/10 px-2 py-1 text-[10px] text-slate-400 sm:block">
              Explore
            </div>
          </div>

          {/* Discovery cards */}

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {/* Developer preview */}

            <div className="rounded-2xl border border-white/10 bg-[#12243A]/90 p-3.5 backdrop-blur-md sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
                    <Code2 size={16} />
                  </div>

                  <span className="text-[11px] font-semibold text-white">
                    Developer profile
                  </span>
                </div>

                <UserRoundSearch size={15} className="text-slate-400" />
              </div>

              <p className="mt-4 text-sm font-semibold text-white">
                Technical skills
              </p>

              <p className="mt-1 text-[11px] leading-5 text-slate-400">
                Explore developers by the technologies they work with.
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {["React", "Node.js", "MongoDB"].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-cyan-300/15 bg-cyan-300/10 px-2 py-1 text-[10px] font-medium text-cyan-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Project preview */}

            <div className="rounded-2xl border border-white/10 bg-[#12243A]/90 p-3.5 backdrop-blur-md sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-400/15 text-blue-300">
                    <FolderKanban size={16} />
                  </div>

                  <span className="text-[11px] font-semibold text-white">
                    Project opportunity
                  </span>
                </div>

                <ArrowUpRight size={15} className="text-slate-400" />
              </div>

              <p className="mt-4 text-sm font-semibold text-white">
                Find your next project
              </p>

              <p className="mt-1 text-[11px] leading-5 text-slate-400">
                Explore opportunities and find projects that fit your interests.
              </p>

              <div className="mt-3 flex items-center gap-2 text-[10px] font-medium text-blue-300">
                <Sparkles size={13} />
                Explore opportunities
              </div>
            </div>
          </div>

          {/* Bottom workflow strip */}

          <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-400/15 text-teal-300">
                  <Users size={14} />
                </div>

                <span className="text-xs font-semibold text-white">
                  From discovery to teamwork
                </span>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-slate-300">
                <span>Discover</span>
                <ArrowRight size={11} className="text-cyan-300" />
                <span>Connect</span>
                <ArrowRight size={11} className="text-cyan-300" />
                <span>Build</span>
              </div>
            </div>
          </div>

          {/* Preview disclaimer */}

          <p className="mt-3 text-center text-[9px] text-slate-500">
            Illustrative interface preview
          </p>
        </div>
      </div>

      {/* Floating decorative indicator */}

      <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-2xl border border-border bg-surface px-4 py-3 shadow-xl sm:flex lg:-left-8">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/10 text-teal-500">
          <BrainCircuit size={19} />
        </div>

        <div>
          <p className="text-xs font-semibold text-heading">
            Skill-based matching
          </p>

          <p className="text-[10px] text-muted">
            Discover relevant connections
          </p>
        </div>
      </div>
    </div>
  );
};

/* ========================================
   DEVELOPER DISCOVERY PREVIEW
   Illustrative UI — not live user data.
======================================== */

const DiscoveryPreview = () => {
  return (
    <div className="relative">
      <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-cyan-500/10 to-blue-500/10 blur-2xl" />

      <div
        className="relative rounded-3xl border border-border bg-surface p-4 shadow-2xl shadow-blue-950/5 sm:p-6"
        role="img"
        aria-label="Illustrative preview of developer discovery and project recruitment"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border-soft pb-4">
          <div>
            <p className="text-sm font-semibold text-heading">
              Explore opportunities
            </p>

            <p className="mt-1 text-xs text-muted">
              An illustrative discovery screen
            </p>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
            <Search size={17} />
          </div>
        </div>

        {/* Search field */}

        <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-border bg-surface-soft px-3.5 py-3">
          <Search size={15} className="text-muted" />

          <span className="text-xs text-muted">
            Skills, technologies or project interests
          </span>
        </div>

        {/* Example discovery item */}

        <div className="mt-4 rounded-2xl border border-border bg-surface-soft/70 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500">
                <Code2 size={20} />
              </div>

              <div>
                <p className="text-sm font-semibold text-heading">
                  Developer discovery
                </p>

                <p className="mt-1 text-xs text-muted">
                  Search by technical skills
                </p>
              </div>
            </div>

            <UserRoundSearch size={17} className="text-brand-400" />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {["Frontend", "Backend", "Full-stack", "UI/UX"].map((item) => (
              <span
                key={item}
                className="rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px] font-medium text-body"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Example project opportunity */}

        <div className="mt-3 rounded-2xl border border-border bg-surface p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                <FolderKanban size={17} />
              </div>

              <div>
                <p className="text-sm font-semibold text-heading">
                  Project opportunities
                </p>

                <p className="text-[11px] text-muted">
                  Explore public recruitment
                </p>
              </div>
            </div>

            <ArrowUpRight size={16} className="text-muted" />
          </div>

          <p className="mt-3 text-xs leading-5 text-muted">
            Discover projects, understand their requirements and explore
            opportunities to contribute.
          </p>
        </div>

        {/* Matching information */}

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-brand-500/15 bg-brand-500/5 p-3.5">
          <Sparkles size={17} className="mt-0.5 shrink-0 text-brand-400" />

          <div>
            <p className="text-xs font-semibold text-heading">
              Intelligent recommendations
            </p>

            <p className="mt-1 text-[11px] leading-5 text-muted">
              Explore relevant developers and projects through skill
              compatibility.
            </p>
          </div>
        </div>

        <p className="mt-3 text-center text-[10px] text-muted">
          Illustrative interface preview
        </p>
      </div>
    </div>
  );
};

/* ========================================
   COLLABORATION PREVIEW
   Illustrative UI — not live conversations.
======================================== */

const CollaborationPreview = () => {
  return (
    <div className="relative">
      <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/10 to-teal-500/10 blur-2xl" />

      <div
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1A2A] p-4 text-white shadow-2xl shadow-blue-950/20 sm:p-5"
        role="img"
        aria-label="Illustrative preview of team conversations and notifications"
      >
        {/* Header */}

        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
              <MessageCircle size={18} />
            </div>

            <div>
              <p className="text-sm font-semibold text-white">
                Team conversation
              </p>

              <p className="mt-0.5 text-[10px] text-slate-400">
                Project collaboration preview
              </p>
            </div>
          </div>

          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-slate-300">
            <Bell size={16} />
          </div>
        </div>

        {/* Conversation sample */}

        <div className="mt-5 space-y-4">
          <div className="max-w-[88%]">
            <p className="mb-1.5 text-[10px] font-medium text-cyan-300">
              Team member
            </p>

            <div className="rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.07] p-3">
              <p className="text-xs leading-5 text-slate-200">
                I've shared the project requirements. Let's discuss how we can
                divide the work.
              </p>
            </div>
          </div>

          <div className="ml-auto max-w-[88%]">
            <p className="mb-1.5 text-right text-[10px] font-medium text-blue-300">
              You
            </p>

            <div className="rounded-2xl rounded-tr-sm bg-blue-600/35 p-3">
              <p className="text-xs leading-5 text-slate-100">
                Sounds good. I'll review the requirements and share my ideas.
              </p>
            </div>
          </div>
        </div>

        {/* Message input illustration */}

        <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-3">
          <span className="flex-1 text-xs text-slate-500">
            Write a message...
          </span>

          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500 text-white">
            <Send size={13} />
          </div>
        </div>

        {/* Notification sample */}

        <div className="mt-4 rounded-xl border border-teal-300/15 bg-teal-300/[0.06] p-3">
          <div className="flex items-start gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-400/15 text-teal-300">
              <UserPlus size={15} />
            </div>

            <div>
              <p className="text-xs font-semibold text-white">Team activity</p>

              <p className="mt-1 text-[11px] leading-5 text-slate-400">
                Keep track of invitations, join requests and notifications.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-3 text-center text-[10px] text-slate-500">
          Illustrative interface preview
        </p>
      </div>
    </div>
  );
};

/* ========================================
   LANDING PAGE
======================================== */

const Landing = () => {
  const pageRef = useRef(null);

  /* ========================================
     GSAP ANIMATIONS
  ======================================== */

  useGSAP(
    () => {
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion) return;

      /* Hero entrance */

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(".hero-badge", {
          opacity: 0,
          y: 14,
          duration: 0.55,
        })
        .from(
          ".hero-title",
          {
            opacity: 0,
            y: 28,
            duration: 0.75,
          },
          "-=0.25",
        )
        .from(
          ".hero-description",
          {
            opacity: 0,
            y: 20,
            duration: 0.65,
          },
          "-=0.4",
        )
        .from(
          ".hero-actions",
          {
            opacity: 0,
            y: 18,
            duration: 0.6,
          },
          "-=0.35",
        )
        .from(
          ".hero-visual",
          {
            opacity: 0,
            x: 24,
            scale: 0.98,
            duration: 0.8,
          },
          "-=0.55",
        );

      /* Section reveal animations */

      gsap.utils.toArray(".reveal-section").forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 30,
          duration: 0.75,
          ease: "power3.out",

          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            once: true,
          },
        });
      });

      /* Feature cards */

      gsap.from(".feature-card", {
        opacity: 0,
        y: 24,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",

        scrollTrigger: {
          trigger: "#features",
          start: "top 78%",
          once: true,
        },
      });

      /* Workflow cards */

      gsap.from(".workflow-card", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",

        scrollTrigger: {
          trigger: "#how-it-works",
          start: "top 80%",
          once: true,
        },
      });
    },
    {
      scope: pageRef,
    },
  );

  /* ========================================
     PAGE
  ======================================== */

  return (
    <div
      ref={pageRef}
      className="
        marketing-scope
        min-h-screen
        overflow-hidden
        bg-background
        text-body
      "
    >
      <PublicNavbar />

      <main>
        {/* ==================================
            01. HERO
        ================================== */}

        <section
          className="
            relative
            isolate
            overflow-hidden
            border-b
            border-border-soft
          "
        >
          {/* Background decoration */}

          <div
            className="
              pointer-events-none
              absolute
              -left-40
              top-10
              h-96
              w-96
              rounded-full
              bg-cyan-500/10
              blur-[120px]
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -right-40
              top-20
              h-[32rem]
              w-[32rem]
              rounded-full
              bg-blue-500/10
              blur-[140px]
            "
          />

          <div
            className="
              relative
              mx-auto
              grid
              w-full
              max-w-7xl
              items-center
              gap-14
              px-5
              py-20
              sm:py-24
              lg:min-h-[calc(100svh-5rem)]
              lg:grid-cols-[0.9fr_1.1fr]
              lg:gap-10
              lg:px-8
              lg:py-16
            "
          >
            {/* Hero text */}

            <div
              className="
                relative
                z-10
                mx-auto
                max-w-2xl
                text-center
                lg:mx-0
                lg:text-left
              "
            >
              <div
                className="
                  hero-badge
                  mb-7
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-brand-500/20
                  bg-brand-500/5
                  px-4
                  py-2
                  text-[11px]
                  font-semibold
                  uppercase
                  tracking-[0.13em]
                  text-brand-400
                "
              >
                <Sparkles size={14} />
                Built for developers who build
              </div>

              <h1
                className="
                  hero-title
                  text-5xl
                  font-bold
                  leading-[1.04]
                  tracking-[-0.055em]
                  text-heading
                  sm:text-6xl
                  xl:text-7xl
                "
              >
                Find your people.
                <span
                  className="
                    mt-2
                    block
                    bg-gradient-to-r
                    from-cyan-500
                    via-blue-500
                    to-teal-500
                    bg-clip-text
                    text-transparent
                  "
                >
                  Build something real.
                </span>
              </h1>

              <p
                className="
                  hero-description
                  mx-auto
                  mt-7
                  max-w-xl
                  text-base
                  leading-8
                  text-muted
                  sm:text-lg
                  lg:mx-0
                "
              >
                Bring developers, skills and project opportunities together.
                Discover compatible collaborators, build your team and turn
                ideas into working products.
              </p>

              {/* CTA buttons */}

              <div
                className="
                  hero-actions
                  mt-9
                  flex
                  flex-col
                  items-center
                  gap-3
                  sm:flex-row
                  sm:justify-center
                  lg:justify-start
                "
              >
                <Link
                  to="/signup"
                  className="
                    group
                    inline-flex
                    min-h-12
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-brand-500
                    px-6
                    py-3
                    text-sm
                    font-semibold
                    text-white
                    shadow-lg
                    shadow-blue-700/20
                    transition-all
                    duration-200
                    hover:-translate-y-0.5
                    hover:bg-brand-600
                    hover:shadow-xl
                  "
                >
                  Start Building
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>

                <a
                  href="#how-it-works"
                  className="
                    inline-flex
                    min-h-12
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border
                    border-border
                    bg-surface
                    px-6
                    py-3
                    text-sm
                    font-semibold
                    text-body
                    transition-all
                    duration-200
                    hover:border-brand-500/40
                    hover:bg-surface-hover
                    hover:text-heading
                  "
                >
                  See how it works
                  <ArrowUpRight size={16} />
                </a>
              </div>

              {/* Value indicators */}

              <div
                className="
                  mt-10
                  flex
                  flex-wrap
                  justify-center
                  gap-x-5
                  gap-y-3
                  text-xs
                  font-medium
                  text-muted
                  lg:justify-start
                "
              >
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-teal-500" />
                  Skill-based discovery
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-teal-500" />
                  AI recommendations
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-teal-500" />
                  Team collaboration
                </span>
              </div>
            </div>

            {/* Hero product visualization */}

            <div className="relative z-10 w-full">
              <HeroProductPreview />
            </div>
          </div>
        </section>

        {/* ==================================
            02. PLATFORM CAPABILITIES STRIP
        ================================== */}

        <section className="border-b border-border-soft bg-surface/50">
          <div
            className="
              mx-auto
              flex
              max-w-7xl
              flex-col
              gap-5
              px-5
              py-7
              sm:px-8
              lg:flex-row
              lg:items-center
              lg:justify-between
              lg:px-8
            "
          >
            <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-muted lg:text-left">
              One connected developer journey
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              <div className="flex items-center gap-2 text-sm font-medium text-body">
                <UserRoundSearch size={17} className="text-cyan-500" />
                Discover
              </div>

              <ArrowRight size={14} className="hidden text-muted sm:block" />

              <div className="flex items-center gap-2 text-sm font-medium text-body">
                <BrainCircuit size={17} className="text-blue-500" />
                Match
              </div>

              <ArrowRight size={14} className="hidden text-muted sm:block" />

              <div className="flex items-center gap-2 text-sm font-medium text-body">
                <Users size={17} className="text-teal-500" />
                Build a team
              </div>

              <ArrowRight size={14} className="hidden text-muted sm:block" />

              <div className="flex items-center gap-2 text-sm font-medium text-body">
                <MessageSquare size={17} className="text-emerald-500" />
                Collaborate
              </div>
            </div>
          </div>
        </section>

        {/* ==================================
            03. FEATURES
        ================================== */}

        <section
          id="features"
          className="
            reveal-section
            border-b
            border-border-soft
            py-24
            sm:py-28
          "
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              eyebrow="Everything in one place"
              title="Everything you need to build with the right people."
              description="
                Move beyond searching for collaborators.
                Discover developers, explore projects,
                form teams and collaborate through one
                connected platform.
              "
            />

            <div
              className="
                mt-14
                grid
                gap-4
                sm:grid-cols-2
                lg:grid-cols-4
              "
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <article
                    key={feature.title}
                    className="
                      feature-card
                      group
                      relative
                      flex
                      min-h-[260px]
                      flex-col
                      overflow-hidden
                      rounded-2xl
                      border
                      border-border
                      bg-surface
                      p-6
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-brand-500/30
                      hover:bg-surface-soft
                      hover:shadow-xl
                      hover:shadow-blue-950/5
                    "
                  >
                    {/* Decorative accent */}

                    <div
                      className={`
                        absolute
                        right-0
                        top-0
                        h-24
                        w-24
                        rounded-full
                        ${feature.accent}
                        opacity-[0.06]
                        blur-2xl
                        transition-opacity
                        duration-300
                        group-hover:opacity-20
                      `}
                    />

                    <div
                      className={`
                        relative
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-2xl
                        border
                        ${feature.iconStyle}
                        transition-transform
                        duration-300
                        group-hover:scale-110
                      `}
                    >
                      <Icon size={21} />
                    </div>

                    <p className="mt-6 text-[10px] font-bold tracking-[0.15em] text-muted">
                      {feature.category}
                    </p>

                    <h3 className="mt-2 text-lg font-semibold text-heading">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================================
            04. DISCOVERY SHOWCASE
        ================================== */}

        <section
          id="discovery"
          className="
            reveal-section
            border-b
            border-border-soft
            py-24
            sm:py-28
          "
        >
          <div
            className="
              mx-auto
              grid
              max-w-7xl
              items-center
              gap-14
              px-5
              lg:grid-cols-2
              lg:gap-20
              lg:px-8
            "
          >
            {/* Text */}

            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-500">
                01 / Discover
              </p>

              <h2
                className="
                  text-3xl
                  font-bold
                  leading-tight
                  tracking-[-0.035em]
                  text-heading
                  sm:text-4xl
                  lg:text-[2.75rem]
                "
              >
                Great teams start with finding the right people.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                Every project needs people with different strengths. Explore
                developers, understand their technical skills and discover
                public project opportunities that interest you.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500">
                    <Code2 size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-heading">
                      Explore technical skills
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-muted">
                      Discover developers through the skills and technologies
                      they work with.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                    <FolderKanban size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-heading">
                      Explore project opportunities
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-muted">
                      Browse public recruitment opportunities and find projects
                      to work on.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-500">
                    <BrainCircuit size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-heading">
                      Explore intelligent recommendations
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-muted">
                      Use skill compatibility to explore potentially relevant
                      developers and projects.
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/signup"
                className="
                  mt-9
                  inline-flex
                  items-center
                  gap-2
                  text-sm
                  font-semibold
                  text-brand-400
                  transition-colors
                  hover:text-brand-500
                "
              >
                Start discovering
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Illustrative discovery panel */}

            <DiscoveryPreview />
          </div>
        </section>

        {/* ==================================
            05. HOW IT WORKS
        ================================== */}

        <section
          id="how-it-works"
          className="
            reveal-section
            border-b
            border-border-soft
            bg-surface/40
            py-24
            sm:py-28
          "
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              eyebrow="A simple workflow"
              title="From an idea to a team that builds."
              description="
                Follow a clear journey from setting up
                your developer profile to finding
                collaborators and building together.
              "
              centered
            />

            {/* Workflow cards */}

            <div
              className="
                relative
                mt-16
                grid
                gap-5
                sm:grid-cols-2
                lg:grid-cols-4
              "
            >
              {/* Connecting line on larger screens */}

              <div
                className="
                  pointer-events-none
                  absolute
                  left-[12%]
                  right-[12%]
                  top-10
                  hidden
                  border-t
                  border-dashed
                  border-brand-500/25
                  lg:block
                "
              />

              {steps.map((step) => {
                const Icon = step.icon;

                return (
                  <article
                    key={step.number}
                    className="
                      workflow-card
                      relative
                      rounded-2xl
                      border
                      border-border
                      bg-surface
                      p-6
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-brand-500/30
                      hover:shadow-lg
                      hover:shadow-blue-950/5
                    "
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-500/15 bg-surface-soft text-brand-400">
                        <Icon size={21} />
                      </div>

                      <span className="font-mono text-sm font-semibold text-brand-400">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-lg font-semibold text-heading">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted">
                      {step.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-10 flex items-center justify-center gap-2 text-center text-xs text-muted">
              <Zap size={15} className="text-teal-500" />A connected journey
              from discovery to collaboration.
            </div>
          </div>
        </section>

        {/* ==================================
            06. TEAM COLLABORATION SHOWCASE
        ================================== */}

        <section
          className="
            reveal-section
            border-b
            border-border-soft
            py-24
            sm:py-28
          "
        >
          <div
            className="
              mx-auto
              grid
              max-w-7xl
              items-center
              gap-14
              px-5
              lg:grid-cols-2
              lg:gap-20
              lg:px-8
            "
          >
            {/* Collaboration preview */}

            <div className="order-2 lg:order-1">
              <CollaborationPreview />
            </div>

            {/* Text */}

            <div className="order-1 lg:order-2">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-teal-500">
                02 / Collaborate
              </p>

              <h2
                className="
                  text-3xl
                  font-bold
                  leading-tight
                  tracking-[-0.035em]
                  text-heading
                  sm:text-4xl
                  lg:text-[2.75rem]
                "
              >
                Finding teammates is just the beginning.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                Once you find the right people, bring your team together. Build
                around a shared project, manage team invitations and stay
                connected through conversations and notifications.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                    <Users size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-heading">
                      Bring your team together
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-muted">
                      Send invitations, receive join requests and form project
                      teams.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-500">
                    <MessageCircle size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-heading">
                      Keep conversations connected
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-muted">
                      Communicate with your teammates through realtime
                      conversations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500">
                    <Bell size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-heading">
                      Stay informed
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-muted">
                      Keep up with relevant team activity and notifications.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================
            07. FINAL CTA
        ================================== */}

        <section
          className="
            reveal-section
            px-5
            py-24
            sm:py-28
          "
        >
          <div className="mx-auto max-w-6xl">
            <div
              className="
                relative
                isolate
                overflow-hidden
                rounded-[2rem]
                bg-gradient-to-br
                from-[#073B8D]
                via-[#087EF5]
                to-[#00AFAF]
                px-6
                py-16
                text-center
                shadow-2xl
                shadow-blue-900/20
                sm:px-12
                sm:py-20
              "
            >
              {/* Decorative shapes */}

              <div className="pointer-events-none absolute -left-24 -top-32 h-80 w-80 rounded-full bg-cyan-300/20 blur-[90px]" />

              <div className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-teal-300/20 blur-[100px]" />

              <div className="relative mx-auto max-w-3xl">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
                  <Sparkles size={22} />
                </div>

                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">
                  Your next step starts here
                </p>

                <h2
                  className="
                    mt-4
                    text-3xl
                    font-bold
                    leading-tight
                    tracking-[-0.035em]
                    text-white
                    sm:text-4xl
                    lg:text-5xl
                  "
                >
                  Your next great project starts with the right people.
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-blue-50 sm:text-base">
                  Bring your skills, ideas and ambition together. Discover your
                  people and start building something meaningful.
                </p>

                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link
                    to="/signup"
                    className="
                      group
                      inline-flex
                      min-h-12
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      bg-white
                      px-6
                      py-3
                      text-sm
                      font-bold
                      text-[#1748DA]
                      shadow-lg
                      transition-all
                      duration-200
                      hover:-translate-y-0.5
                      hover:bg-blue-50
                    "
                  >
                    Create your account
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    to="/login"
                    className="
                      inline-flex
                      min-h-12
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-white/30
                      bg-white/10
                      px-6
                      py-3
                      text-sm
                      font-semibold
                      text-white
                      transition-all
                      duration-200
                      hover:bg-white/20
                    "
                  >
                    Already a member? Login
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================================
          FOOTER
      ================================== */}

      <footer className="border-t border-border-soft bg-surface/40">
        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            gap-7
            px-5
            py-9
            sm:px-8
            lg:flex-row
            lg:items-center
            lg:justify-between
            lg:px-8
          "
        >
          {/* Brand */}

          <div className="text-center lg:text-left">
            <p className="text-lg font-bold tracking-tight text-heading">
              Let's Build
            </p>

            <p className="mt-1 text-xs text-muted">
              Built for developers who want to build.
            </p>
          </div>

          {/* Footer navigation */}

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-muted"
          >
            <a
              href="#features"
              className="transition-colors hover:text-brand-400"
            >
              Features
            </a>

            <a
              href="#discovery"
              className="transition-colors hover:text-brand-400"
            >
              Discover
            </a>

            <a
              href="#how-it-works"
              className="transition-colors hover:text-brand-400"
            >
              How it works
            </a>

            <Link
              to="/login"
              className="transition-colors hover:text-brand-400"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="transition-colors hover:text-brand-400"
            >
              Sign up
            </Link>
          </nav>
        </div>

        <div className="border-t border-border-soft px-5 py-4 text-center">
          <p className="text-[11px] text-muted">
            Let's Build · Discover. Connect. Build together.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
