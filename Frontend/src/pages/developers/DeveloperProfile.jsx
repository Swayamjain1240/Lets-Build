import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import { useCallback, useEffect, useState } from "react";

import ProfileHeader from "../../components/profile/ProfileHeader.jsx";
import ProfileAbout from "../../components/profile/ProfileAbout.jsx";
import ProfileSkills from "../../components/profile/ProfileSkills.jsx";
import ProfileEducation from "../../components/profile/ProfileEducation.jsx";
import ProfileDetailSkeleton from "../../components/profile/ProfileDetailSkeleton.jsx";

import DeveloperInviteSection from "../../components/request/DeveloperInviteSection.jsx";
import StartConversationButton from "../../components/chat/StartConversationButton.jsx";

import { getDeveloperById } from "../../services/userServices.js";

const extractDeveloper = (response) => {
  return (
    response?.data?.user || response?.data?.developer || response?.data || null
  );
};

export default function DeveloperProfile() {
  const { id } = useParams();

  const [developer, setDeveloper] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDeveloper = useCallback(async () => {
    if (!id) {
      setError("Developer ID is missing.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await getDeveloperById(id);

      const data = extractDeveloper(response);

      if (!data?._id) {
        throw new Error("Developer not found.");
      }

      setDeveloper(data);
    } catch (err) {
      console.error("Failed to load developer:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load developer profile.",
      );

      setDeveloper(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDeveloper();
  }, [fetchDeveloper]);

  if (loading) {
    return <ProfileDetailSkeleton />;
  }

  if (error || !developer) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-2xl items-center justify-center">
        <section className="w-full rounded-[28px] border border-border bg-surface p-7 text-center shadow-2xl shadow-black/10 sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
            <Users size={27} />
          </div>

          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-400">
            Developer discovery
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-heading">
            Developer unavailable
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">
            {error || "Developer profile could not be found."}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/developers"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface-hover"
            >
              <ArrowLeft size={16} />
              Back to developers
            </Link>

            <button
              type="button"
              onClick={fetchDeveloper}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              <RefreshCw size={16} />
              Try again
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="developer-profile-page mx-auto max-w-6xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/developers"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-heading"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to developers
          </Link>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-400">
            <Sparkles size={13} />
            Community profile
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            Developer profile
          </h1>

          <p className="mt-2 text-sm leading-6 text-muted">
            Explore this developer's experience, technical skills and
            background.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-xl border border-border bg-surface/70 px-3 py-2 text-xs font-medium text-muted sm:self-center">
          <ShieldCheck size={15} className="text-emerald-400" />
          Let's Build community
        </div>
      </header>

      <ProfileHeader profile={developer} variant="developer" />

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.75fr)]">
        <main className="min-w-0 space-y-5">
          <ProfileAbout bio={developer.bio} variant="developer" />

          <ProfileSkills
            skills={developer.skills || []}
            rawSkills={developer.rawSkills || []}
            variant="developer"
          />
        </main>

        <aside className="min-w-0 space-y-5">
          <ProfileEducation college={developer.college} variant="developer" />

          <section className="relative isolate overflow-hidden rounded-2xl border border-brand-500/20 bg-surface p-5 shadow-xl shadow-black/5 sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 -z-10 h-48 w-48 rounded-full bg-brand-500/15 blur-[65px]"
            />

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
                <Users size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-heading">
                  Connect and collaborate
                </p>

                <p className="mt-0.5 text-xs text-muted">
                  Start building together.
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-muted">
              Have an idea or project in mind? Start a conversation and explore
              opportunities to work together.
            </p>

            <div className="mt-5">
              <StartConversationButton developer={developer} />
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-border-soft pt-4 text-[11px] leading-5 text-muted">
              <ShieldCheck size={14} className="shrink-0 text-emerald-400" />
              Connect with developers through Let's Build.
            </div>
          </section>

          <DeveloperInviteSection developer={developer} />
        </aside>
      </div>

      <footer className="flex flex-col gap-2 border-t border-border-soft pt-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p className="text-xs text-muted">
          Discover people. Share ideas. Build together.
        </p>

        <Link
          to="/developers"
          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-brand-400 transition-colors hover:text-brand-300"
        >
          Explore more developers
          <ArrowRight size={14} />
        </Link>
      </footer>
    </div>
  );
}
