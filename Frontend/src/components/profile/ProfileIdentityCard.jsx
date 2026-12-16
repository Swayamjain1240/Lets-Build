import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Code2,
  GraduationCap,
  Link2,
  Pencil,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

import Avatar from "../user/Avatar.jsx";
import SkillBadge from "../user/SkillBadge.jsx";

export default function ProfileIdentityCard({ profile }) {
  if (!profile) return null;

  const skills =
    profile.skills?.length > 0 ? profile.skills : profile.rawSkills || [];
  const college = profile.college || {};
  const hasEducation = Boolean(
    college.name || college.branch || college.passingYear,
  );

  return (
    <article className="workspace-profile-identity-card overflow-hidden rounded-[30px] border shadow-2xl">
      <header className="workspace-profile-card-top relative overflow-hidden px-6 py-5 sm:px-8">
        <div className="workspace-profile-card-glow" aria-hidden="true" />
        <div className="relative flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-cyan-200">
              <Code2 size={20} />
            </span>
            <div>
              <p className="text-xs font-extrabold tracking-[0.12em] text-white">
                LET'S BUILD
              </p>
              <p className="mt-1 text-[9px] font-semibold tracking-[0.2em] text-slate-400">
                DEVELOPER COMMUNITY
              </p>
            </div>
          </div>
          <span className="rounded-full border border-cyan-200/20 bg-cyan-200/10 px-3 py-1.5 text-[9px] font-bold tracking-[0.16em] text-cyan-100">
            DEVELOPER IDENTITY
          </span>
        </div>
      </header>

      <div className="workspace-profile-card-metal relative px-5 pb-6 pt-7 sm:px-8 sm:pb-8">
        <section className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="workspace-profile-avatar-frame mx-auto shrink-0 rounded-[25px] p-[3px] shadow-xl sm:mx-0">
            <Avatar
              src={profile.profilePicture}
              name={profile.name || "Developer"}
              size="xl"
              className="h-28 w-28 rounded-[22px] sm:h-32 sm:w-32"
            />
          </div>

          <div className="min-w-0 flex-1 text-center sm:text-left">
            <p className="text-[9px] font-extrabold tracking-[0.2em] text-slate-500">
              DEVELOPER PROFILE
            </p>
            <h1 className="mt-2 break-words text-2xl font-extrabold tracking-tight text-[#172438] sm:text-3xl">
              {profile.name || "Developer"}
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-600">
              {profile.experience || "Beginner"} Developer
            </p>
            {college.name && (
              <p className="mt-1.5 flex items-center justify-center gap-1.5 text-xs text-slate-600 sm:justify-start">
                <GraduationCap size={13} />
                {college.name}
              </p>
            )}
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/55 px-3 py-1.5 text-[10px] font-bold text-slate-700 shadow-sm">
                <ShieldCheck size={12} className="text-teal-700" />
                Let's Build Member
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/55 px-3 py-1.5 text-[10px] font-bold text-slate-700 shadow-sm">
                <Code2 size={12} className="text-blue-700" />
                {skills.length} {skills.length === 1 ? "skill" : "skills"}
              </span>
            </div>
          </div>

          <Link
            to="/profile/edit"
            className="workspace-profile-edit-button inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/80 bg-white/60 px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm transition-all hover:bg-white"
          >
            <Pencil size={14} />
            Edit profile
          </Link>
        </section>

        <div className="workspace-metal-divider my-7" />

        <section>
          <div className="mb-3 flex items-center gap-2">
            <UserRound size={15} className="text-slate-600" />
            <h2 className="text-[10px] font-extrabold tracking-[0.17em] text-slate-600">
              ABOUT THE DEVELOPER
            </h2>
          </div>
          <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#35445a]">
            {profile.bio || "This developer has not added an introduction yet."}
          </p>
        </section>

        <div className="workspace-metal-divider my-7" />

        <div className="grid gap-7 md:grid-cols-[1.35fr_1fr]">
          <section className="min-w-0">
            <div className="mb-3 flex items-center gap-2">
              <Code2 size={15} className="text-blue-700" />
              <h2 className="text-[10px] font-extrabold tracking-[0.17em] text-slate-600">
                TECH STACK
              </h2>
              <span className="ml-auto rounded-full border border-white/80 bg-white/55 px-2 py-1 text-[9px] font-bold text-slate-600">
                {skills.length} SKILLS
              </span>
            </div>
            {skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <SkillBadge
                    key={
                      skill?._id ||
                      skill?.name ||
                      skill?.displayName ||
                      skill ||
                      index
                    }
                    skill={skill}
                  />
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">No skills added yet.</p>
            )}
          </section>

          <section className="min-w-0">
            <div className="mb-3 flex items-center gap-2">
              <GraduationCap size={16} className="text-slate-600" />
              <h2 className="text-[10px] font-extrabold tracking-[0.17em] text-slate-600">
                EDUCATION
              </h2>
            </div>
            {hasEducation ? (
              <div className="space-y-2">
                {college.name && (
                  <p className="break-words text-sm font-bold text-[#26374c]">
                    {college.name}
                  </p>
                )}
                {college.branch && (
                  <p className="break-words text-xs text-slate-600">
                    {college.branch}
                  </p>
                )}
                {college.passingYear && (
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                    <CalendarDays size={12} />
                    Class of {college.passingYear}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                Education details not added.
              </p>
            )}
          </section>
        </div>

        <div className="workspace-metal-divider my-7" />

        <section>
          <div className="mb-3 flex items-center gap-2">
            <Link2 size={15} className="text-slate-600" />
            <h2 className="text-[10px] font-extrabold tracking-[0.17em] text-slate-600">
              PROFESSIONAL LINKS
            </h2>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <ProfileExternalLink
              href={profile.githubUrl}
              label="GitHub"
              icon={Code2}
            />
            <ProfileExternalLink
              href={profile.linkedinUrl}
              label="LinkedIn"
              icon={BriefcaseBusiness}
            />
          </div>
        </section>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-500/25 pt-4">
          <span className="flex items-center gap-2 text-[9px] font-bold tracking-[0.16em] text-slate-600">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600" />
            DISCOVER · CONNECT · BUILD
          </span>
          <span className="text-[9px] font-bold tracking-[0.16em] text-slate-500">
            BUILT TOGETHER.
          </span>
        </div>
      </div>
    </article>
  );
}

function ProfileExternalLink({ href, label, icon: Icon }) {
  if (!href) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-white/80 bg-white/35 px-3 py-3 text-xs text-slate-500">
        <Icon size={15} />
        {label} not added
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-w-0 items-center gap-2 rounded-xl border border-white/80 bg-white/55 px-3 py-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-white"
    >
      <Icon size={15} className="shrink-0" />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <ArrowUpRight size={13} className="shrink-0" />
    </a>
  );
}
