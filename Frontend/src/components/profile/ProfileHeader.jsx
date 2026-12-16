import { ExternalLink, GraduationCap, MapPin, Sparkles } from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import { Link } from "react-router-dom";

import Avatar from "../user/Avatar.jsx";

export default function ProfileHeader({
  profile,
  isOwnProfile = false,
  variant = "default",
}) {
  if (!profile) return null;

  const { name, profilePicture, experience, githubUrl, linkedinUrl, college } =
    profile;

  const featured = variant === "developer";

  if (!featured) {
    return (
      <section className="rounded-2xl border border-border bg-surface p-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <Avatar src={profilePicture} name={name} size="xl" />

          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-heading">
                  {name || "Developer"}
                </h1>

                <p className="mt-2 text-sm font-medium text-brand-400">
                  {experience || "Beginner"} Developer
                </p>

                {college?.name && (
                  <p className="mt-2 text-sm text-muted">{college.name}</p>
                )}
              </div>

              {isOwnProfile && (
                <Link
                  to="/profile/edit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-heading transition-colors hover:bg-background"
                >
                  <span>Edit profile</span>
                </Link>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {githubUrl && (
                <ExternalProfileLink
                  href={githubUrl}
                  icon={FaGithub}
                  label="GitHub"
                />
              )}

              {linkedinUrl && (
                <ExternalProfileLink
                  href={linkedinUrl}
                  icon={FaLinkedin}
                  label="LinkedIn"
                />
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate overflow-hidden rounded-[28px] border border-border bg-surface shadow-2xl shadow-black/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-36 -z-10 h-96 w-96 rounded-full bg-brand-500/15 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-72 w-72 rounded-full bg-cyan-400/[0.08] blur-[90px]"
      />

      <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600" />

      <div className="relative p-5 sm:p-7 lg:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="mx-auto shrink-0 sm:mx-0">
            <div className="rounded-[25px] bg-gradient-to-br from-cyan-400 via-blue-600 to-violet-600 p-[3px] shadow-xl shadow-blue-950/20">
              <div className="rounded-[22px] bg-surface p-1">
                <Avatar
                  src={profilePicture}
                  name={name}
                  size="xl"
                  className="h-28 w-28 rounded-[19px] text-3xl sm:h-32 sm:w-32"
                />
              </div>
            </div>
          </div>

          <div className="min-w-0 flex-1 text-center sm:text-left">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-brand-400">
                  <Sparkles size={12} />
                  Developer identity
                </div>

                <h1 className="mt-3 break-words text-2xl font-extrabold tracking-tight text-heading sm:text-3xl lg:text-4xl">
                  {name || "Developer"}
                </h1>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1.5 text-xs font-semibold text-brand-400">
                    <Sparkles size={13} />
                    {experience || "Beginner"}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted">
                    <GraduationCap size={14} />
                    Developer
                  </span>
                </div>

                {college?.name && (
                  <p className="mt-4 inline-flex max-w-full items-center justify-center gap-2 text-sm text-muted sm:justify-start">
                    <MapPin size={15} className="shrink-0 text-brand-400" />
                    <span className="truncate">{college.name}</span>
                  </p>
                )}
              </div>

              {isOwnProfile && (
                <Link
                  to="/profile/edit"
                  className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-4 text-xs font-semibold text-heading transition-all hover:border-brand-500/35 hover:bg-brand-500/5"
                >
                  Edit profile
                </Link>
              )}
            </div>

            {(githubUrl || linkedinUrl) && (
              <div className="mt-6 flex flex-wrap justify-center gap-2 sm:justify-start">
                {githubUrl && (
                  <ExternalProfileLink
                    href={githubUrl}
                    icon={FaGithub}
                    label="GitHub"
                    featured
                  />
                )}

                {linkedinUrl && (
                  <ExternalProfileLink
                    href={linkedinUrl}
                    icon={FaLinkedin}
                    label="LinkedIn"
                    featured
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExternalProfileLink({ href, icon: Icon, label, featured = false }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${label} profile`}
      className={`inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-all ${
        featured
          ? "border-border bg-background/65 text-heading hover:border-brand-500/35 hover:bg-brand-500/10"
          : "border-border text-muted hover:border-brand-500/30 hover:text-heading"
      }`}
    >
      <Icon size={16} />
      {label}
      <ExternalLink size={12} className="opacity-60" />
    </a>
  );
}
