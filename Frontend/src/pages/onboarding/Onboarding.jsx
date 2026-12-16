import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  GraduationCap,
  Link2,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
  LoaderCircle,
} from "lucide-react";

import useAuth from "../../hooks/useAuth.js";
import useOnboardingForm from "../../hooks/useOnboardingForm.js";
import { getCurrentUser } from "../../services/authService.js";
import { gsap, useGSAP } from "../../lib/gsap.js";

import OnboardingProgress from "./OnboardingProgress.jsx";
import AboutYouStep from "./steps/AboutYouStep.jsx";
import SkillsStep from "./steps/SkillsStep.jsx";
import EducationStep from "./steps/EducationStep.jsx";
import ReviewStep from "./steps/ReviewStep.jsx";

const steps = [
  {
    title: "About you",
    description: "Introduce yourself to the developer community.",
    eyebrow: "YOUR IDENTITY",
    icon: UserRound,
    sideDescription: "Add a photo and a short introduction.",
  },
  {
    title: "Skills",
    description: "Show the technologies and tools you work with.",
    eyebrow: "YOUR EXPERTISE",
    icon: Code2,
    sideDescription: "Highlight your technical strengths.",
  },
  {
    title: "Education",
    description: "Share your academic background.",
    eyebrow: "YOUR BACKGROUND",
    icon: GraduationCap,
    sideDescription: "Help others understand your journey.",
  },
  {
    title: "Review",
    description: "Add your developer links and review your profile.",
    eyebrow: "FINAL DETAILS",
    icon: Link2,
    sideDescription: "Make your profile ready to discover.",
  },
];

const highlights = [
  {
    icon: Code2,
    title: "Show your skills",
    description: "Help developers understand what you build with.",
  },
  {
    icon: UsersRound,
    title: "Find collaborators",
    description: "Make it easier to discover compatible teammates.",
  },
  {
    icon: Sparkles,
    title: "Build your presence",
    description: "Create a profile that represents your journey.",
  },
];

const onboardingSteps = [AboutYouStep, SkillsStep, EducationStep, ReviewStep];

export default function Onboarding() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const form = useOnboardingForm(user);

  const contentRef = useRef(null);

  const [saveError, setSaveError] = useState("");

  const currentStep = steps[form.step];
  const CurrentStepIcon = currentStep.icon;
  const CurrentStep = onboardingSteps[form.step];

  useEffect(() => {
    if (!form.firstErrorField) return;

    const field = document.getElementById(form.firstErrorField);

    if (field) {
      field.focus();

      const reducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      field.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  }, [form.firstErrorField, form.step]);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion || !contentRef.current) return;

      gsap.fromTo(
        contentRef.current,
        {
          opacity: 0,
          y: 14,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: "power2.out",
        },
      );
    },
    {
      scope: contentRef,
      dependencies: [form.step],
      revertOnUpdate: true,
    },
  );

  const handleContinue = (event) => {
    event.preventDefault();

    if (form.isSubmitting) return;
    if (form.step >= steps.length - 1) return;

    setSaveError("");
    form.next();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.step !== steps.length - 1) return;
    if (form.isSubmitting) return;

    setSaveError("");

    const result = await form.submit();

    if (!result) return;

    try {
      const currentUserResponse = await getCurrentUser();
      const currentUser = currentUserResponse.data;

      if (!currentUser?.isOnboarded) {
        throw new Error(
          "Your profile was saved, but onboarding status was not updated.",
        );
      }

      setUser(currentUser);
      navigate("/home", { replace: true });
    } catch (error) {
      setSaveError(
        error.response?.data?.message ||
          error.message ||
          "Your profile was saved, but we could not refresh your session.",
      );
    }
  };

  const displayedError = saveError || form.formError;

  return (
    <main className="marketing-scope relative min-h-screen overflow-hidden bg-background text-body">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 -top-40 h-[440px] w-[440px] rounded-full bg-cyan-400/[0.07] blur-[110px]" />
        <div className="absolute -right-40 top-40 h-[480px] w-[480px] rounded-full bg-blue-500/[0.08] blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-teal-400/[0.05] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-5 sm:px-6 sm:pt-7 lg:px-8">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="Let's Build home"
            className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            <img
              src="/lets-build-icon.svg"
              alt=""
              className="h-10 w-10 object-contain"
            />

            <span className="text-lg font-bold tracking-tight text-heading">
              Let's Build
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-2 text-xs text-muted sm:inline-flex">
              <ShieldCheck size={14} className="text-teal-400" />
              Secure profile setup
            </div>

            <div className="flex max-w-[230px] items-center gap-2 rounded-full border border-border bg-surface/70 py-1.5 pl-1.5 pr-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-500/15 text-sm font-semibold text-brand-400">
                {user?.profilePicture ? (
                  <img
                    src={user.profilePicture}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  (user?.name || "U").charAt(0).toUpperCase()
                )}
              </div>

              <span className="truncate text-xs font-medium text-heading">
                {user?.name || "Your account"}
              </span>
            </div>
          </div>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(260px,0.78fr)_minmax(0,1.22fr)] lg:gap-12">
          <aside className="lg:sticky lg:top-8">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-400/20 bg-brand-500/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-brand-400">
              <Sparkles size={13} />
              DEVELOPER PROFILE SETUP
            </div>

            <h1 className="max-w-lg text-3xl font-bold leading-tight tracking-tight text-heading sm:text-4xl xl:text-[42px]">
              Make your profile
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-blue-600 bg-clip-text text-transparent">
                work for you.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-muted">
              Tell the community what you enjoy building, what you know, and the
              kind of people you would like to build with.
            </p>

            <div className="mt-8 space-y-3">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl border border-border-soft bg-surface/55 p-4 transition-colors hover:border-brand-400/25 hover:bg-surface"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-400/15 bg-brand-500/10 text-brand-400">
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-sm font-semibold text-heading">
                        {item.title}
                      </h2>

                      <p className="mt-1 text-xs leading-5 text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-teal-400/15 bg-teal-400/[0.05] p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={18}
                  className="mt-0.5 shrink-0 text-teal-400"
                />

                <div>
                  <p className="text-sm font-semibold text-heading">
                    Your account is already set up
                  </p>

                  <p className="mt-1 text-xs leading-5 text-muted">
                    Your signup name is saved. You only need to complete the
                    details that make your developer profile useful.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs leading-5 text-muted">
              You can add your details step by step. Education and social links
              are optional.
            </p>
          </aside>

          <section className="min-w-0">
            <OnboardingProgress
              steps={steps}
              currentStep={form.step}
              onStepChange={form.goToStep}
            />

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={form.isSubmitting}
            >
              <div
                ref={contentRef}
                className="overflow-hidden rounded-3xl border border-border bg-surface/90 shadow-2xl shadow-black/10"
              >
                <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-700" />

                <div className="p-5 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-400/20 bg-brand-500/10 text-brand-400">
                        <CurrentStepIcon size={22} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] font-bold tracking-[0.16em] text-brand-400">
                          {currentStep.eyebrow}
                        </p>

                        <h2 className="mt-1 text-xl font-bold tracking-tight text-heading sm:text-2xl">
                          {currentStep.title}
                        </h2>

                        <p className="mt-1.5 text-xs leading-5 text-muted sm:text-sm">
                          {currentStep.description}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full border border-border bg-surface-soft px-3 py-1.5 text-[11px] font-medium text-muted">
                      {String(form.step + 1).padStart(2, "0")} / 04
                    </span>
                  </div>

                  <div className="my-7 h-px bg-border-soft" />

                  <CurrentStep key={form.step} form={form} user={user} />

                  {displayedError && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="mt-7 flex items-start gap-3 rounded-xl border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger"
                    >
                      <span className="mt-0.5 shrink-0">
                        <ShieldCheck size={17} />
                      </span>

                      <p className="leading-6">{displayedError}</p>
                    </div>
                  )}

                  <div className="mt-9 flex flex-col-reverse gap-3 border-t border-border-soft pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      key="onboarding-back"
                      type="button"
                      onClick={form.back}
                      disabled={form.step === 0 || form.isSubmitting}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-muted transition-colors hover:bg-surface-hover hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 disabled:pointer-events-none disabled:opacity-35"
                    >
                      <ArrowLeft size={16} />
                      Back
                    </button>

                    {form.step < steps.length - 1 ? (
                      <button
                        key={`onboarding-continue-${form.step}`}
                        type="button"
                        onClick={handleContinue}
                        disabled={form.isSubmitting}
                        className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-blue-700 px-6 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-60"
                      >
                        Continue
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </button>
                    ) : (
                      <button
                        key="onboarding-complete-profile"
                        type="submit"
                        disabled={form.isSubmitting}
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-blue-700 px-6 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-60"
                      >
                        {form.isSubmitting ? (
                          <>
                            <LoaderCircle size={17} className="animate-spin" />
                            Saving profile...
                          </>
                        ) : (
                          <>
                            Complete profile
                            <CheckCircle2 size={17} />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </form>

            <div className="mt-4 flex items-center justify-center gap-2 text-center text-[11px] text-muted">
              <ShieldCheck size={13} className="text-teal-400" />
              Your profile details are saved to your Let's Build account.
            </div>
          </section>
        </div>

        <footer className="mt-12 border-t border-border-soft pt-5 text-center">
          <p className="text-xs text-muted">
            Let's Build · Discover, connect and build together.
          </p>
        </footer>
      </div>
    </main>
  );
}
