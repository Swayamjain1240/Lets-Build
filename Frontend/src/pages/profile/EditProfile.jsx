import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  GraduationCap,
  Link2,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import ProfileDetailSkeleton from "../../components/profile/ProfileDetailSkeleton.jsx";
import ProfileFormFields from "../../components/profile/ProfileFormFields.jsx";

import useProfileForm from "../../hooks/useProfileForm.js";
import useAuth from "../../hooks/useAuth.js";

import { getCurrentUser } from "../../services/authService.js";

import { gsap, useGSAP } from "../../lib/gsap.js";

const profileSections = [
  {
    icon: UserRound,
    title: "Personal introduction",
    description: "Your photo and developer bio.",
  },
  {
    icon: Code2,
    title: "Technical expertise",
    description: "Your skills and experience level.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Your academic background.",
  },
  {
    icon: Link2,
    title: "Professional links",
    description: "Your GitHub and LinkedIn profiles.",
  },
];

export default function EditProfile() {
  const navigate = useNavigate();

  const { user, setUser } = useAuth();

  const form = useProfileForm();

  useGSAP(() => {
    gsap.from(".edit-profile-page", {
      opacity: 0,
      y: 12,
      duration: 0.5,
      ease: "power3.out",
    });
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const response = await form.submit();

    if (!response) return;

    try {
      const currentUserResponse = await getCurrentUser();

      if (currentUserResponse?.data) {
        setUser(currentUserResponse.data);
      }

      navigate("/profile", {
        replace: true,
      });
    } catch (error) {
      console.error("Profile saved but user refresh failed:", error);

      // The profile update succeeded; return to the profile
      // even if refreshing the session data fails.
      navigate("/profile", {
        replace: true,
      });
    }
  };

  if (form.loading) {
    return <ProfileDetailSkeleton />;
  }

  if (form.error && !form.formData) {
    return (
      <section className="mx-auto max-w-2xl rounded-3xl border border-border bg-surface px-6 py-12 text-center sm:px-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/5 text-red-400">
          <UserRound size={25} />
        </div>

        <h2 className="mt-5 text-xl font-bold text-heading">
          Unable to edit profile
        </h2>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
          {form.error}
        </p>

        <Link
          to="/profile"
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface"
        >
          <ArrowLeft size={16} />
          Back to profile
        </Link>
      </section>
    );
  }

  return (
    <div className="edit-profile-page mx-auto w-full max-w-6xl space-y-6">
      {/* Page heading */}
      <header>
        <Link
          to="/profile"
          className="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-muted transition-colors hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          <ArrowLeft size={16} />
          Back to profile
        </Link>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1.5 text-xs font-semibold text-brand-400">
              <UserRound size={14} />
              Profile settings
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Edit your profile
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Keep your developer profile up to date. Share what you build, the
              technologies you use, and where people can find your work.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
              <ShieldCheck size={17} />
            </div>

            <div>
              <p className="text-xs font-semibold text-heading">
                Account profile
              </p>

              <p className="text-[10px] text-muted">Editing your details</p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        {/* Main form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          aria-busy={form.saving}
          className="min-w-0 overflow-hidden rounded-3xl border border-border bg-surface"
        >
          <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-700" />

          <div className="p-5 sm:p-7 lg:p-8">
            <div className="flex flex-col gap-2 border-b border-border-soft pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-heading">
                  Your developer details
                </h2>

                <p className="mt-1 text-xs leading-5 text-muted">
                  Update the information shown on your public developer profile.
                </p>
              </div>

              <span className="w-fit rounded-full border border-border bg-background px-3 py-1.5 text-[10px] font-semibold text-muted">
                Changes are saved when submitted
              </span>
            </div>

            <div className="py-6">
              <ProfileFormFields
                form={form}
                userName={user?.name || "Developer"}
              />
            </div>

            {form.error && (
              <div
                role="alert"
                aria-live="assertive"
                className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3.5 text-sm leading-6 text-red-400"
              >
                {form.error}
              </div>
            )}

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border-soft pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to="/profile"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-muted transition-colors hover:bg-background hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={form.saving}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/10 transition-all hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50"
              >
                {form.saving ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                    />
                    Saving changes...
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    Save changes
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Supporting guidance */}
        <aside className="space-y-4 lg:sticky lg:top-24">
          <section className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
                <CheckCircle2 size={18} />
              </div>

              <h2 className="text-sm font-bold text-heading">
                Profile checklist
              </h2>
            </div>

            <p className="mt-3 text-xs leading-5 text-muted">
              A useful developer profile gives other people enough context to
              understand your experience and start a conversation.
            </p>

            <div className="mt-5 space-y-4">
              {profileSections.map((section) => {
                const Icon = section.icon;

                return (
                  <div key={section.title} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted">
                      <Icon size={15} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-heading">
                        {section.title}
                      </p>

                      <p className="mt-1 text-[11px] leading-5 text-muted">
                        {section.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-brand-500/15 bg-brand-500/[0.04] p-5">
            <div className="flex items-center gap-2 text-brand-400">
              <ShieldCheck size={17} />
              <h2 className="text-sm font-semibold">
                A few things to remember
              </h2>
            </div>

            <ul className="mt-3 space-y-2 text-xs leading-5 text-muted">
              <li>Use a clear profile photo so teammates can recognize you.</li>

              <li>List technologies you can genuinely work with.</li>

              <li>Keep your GitHub and LinkedIn links accurate.</li>

              <li>
                Education details can be left blank when they do not apply.
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
