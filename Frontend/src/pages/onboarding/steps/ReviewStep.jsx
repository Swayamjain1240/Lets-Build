import {
  CheckCircle2,
  Code2,
  ExternalLink,
  GraduationCap,
  Link2,
  ShieldCheck,
  Sparkles,
  UserRound,
  BriefcaseBusiness,
} from "lucide-react";

import Input from "../../../components/common/Input.jsx";
import { getOnboardingSkills } from "../../../utils/onboardingValidation.js";

const getSafeProfileLink = (value, expectedDomain) => {
  if (!value?.trim()) {
    return null;
  }

  try {
    const url = new URL(value.trim());

    const validProtocol = url.protocol === "https:" || url.protocol === "http:";

    const validDomain =
      url.hostname === expectedDomain ||
      url.hostname === `www.${expectedDomain}`;

    if (!validProtocol || !validDomain) {
      return null;
    }

    return {
      href: url.toString(),
      label: `${url.hostname}${url.pathname}`.replace(/\/$/, ""),
    };
  } catch {
    return null;
  }
};

const MetallicDivider = () => (
  <div
    aria-hidden="true"
    className="my-6 h-px"
    style={{
      background:
        "linear-gradient(90deg, transparent, rgba(71,85,105,0.45), rgba(255,255,255,0.95), rgba(100,116,139,0.35), transparent)",
    }}
  />
);

const MetallicLabel = ({ icon: Icon, children }) => (
  <div className="mb-3 flex items-center gap-2">
    <Icon size={15} className="shrink-0 text-slate-600" />

    <h4 className="text-[10px] font-extrabold tracking-[0.16em] text-slate-600">
      {children}
    </h4>
  </div>
);

export default function ReviewStep({ form, user }) {
  const { formData, errors, change, previewUrl } = form;

  const skills = getOnboardingSkills(formData.skills);

  const imageSource = previewUrl || user?.profilePicture || "";

  const github = getSafeProfileLink(formData.githubUrl, "github.com");

  const linkedin = getSafeProfileLink(formData.linkedinUrl, "linkedin.com");

  const educationAdded = Boolean(
    formData.college.name.trim() ||
    formData.college.branch.trim() ||
    formData.college.passingYear,
  );

  const experience = formData.experience || "Beginner";

  return (
    <div className="space-y-8">
      <header>
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-400/20 bg-brand-500/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-brand-400">
          <Sparkles size={13} />
          YOUR DEVELOPER IDENTITY
        </div>

        <h3 className="mt-3 text-lg font-bold text-heading">
          Your profile, beautifully presented.
        </h3>

        <p className="mt-1.5 max-w-xl text-xs leading-6 text-muted">
          Here's how your developer identity will appear to the Let's Build
          community. Review your information and add your professional links
          before completing your profile.
        </p>
      </header>

      <section aria-label="Developer profile preview">
        <div
          className="relative overflow-hidden rounded-[30px] p-[2px] shadow-2xl shadow-black/20"
          style={{
            background:
              "linear-gradient(125deg, #ffffff 0%, #8794a3 12%, #f8fafc 24%, #657486 39%, #ffffff 53%, #8996a5 70%, #e8edf3 85%, #526174 100%)",
          }}
        >
          <div
            className="relative overflow-hidden rounded-[28px]"
            style={{
              background:
                "linear-gradient(135deg, #eef2f6 0%, #cbd3dd 18%, #f8fafc 36%, #b7c1cd 54%, #e8edf2 73%, #aab5c2 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                background:
                  "repeating-linear-gradient(120deg, transparent 0px, transparent 3px, rgba(255,255,255,0.42) 4px, transparent 5px)",
              }}
            />

            <div className="relative">
              <div className="relative overflow-hidden bg-gradient-to-r from-[#101b2d] via-[#243750] to-[#101b2d] px-5 py-5 sm:px-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-cyan-300 shadow-inner">
                      <Code2 size={21} />
                    </div>

                    <div>
                      <p className="text-sm font-bold tracking-wide text-white">
                        LET'S BUILD
                      </p>

                      <p className="mt-0.5 text-[9px] font-medium tracking-[0.2em] text-slate-400">
                        DEVELOPER COMMUNITY
                      </p>
                    </div>
                  </div>

                  <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5">
                    <span className="text-[9px] font-bold tracking-[0.16em] text-cyan-200">
                      PROFILE PREVIEW
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative px-5 pb-5 pt-6 sm:px-7 sm:pb-7">
                <section className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div
                    className="relative mx-auto shrink-0 rounded-[23px] p-[3px] shadow-xl sm:mx-0"
                    style={{
                      background:
                        "linear-gradient(135deg, #ffffff, #68788b, #ffffff, #7d8a98)",
                    }}
                  >
                    <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-[20px] border border-white/80 bg-gradient-to-br from-[#dce3eb] via-[#aab7c6] to-[#f8fafc] sm:h-32 sm:w-32">
                      {imageSource ? (
                        <img
                          src={imageSource}
                          alt={`${user?.name || "Developer"} profile`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <UserRound size={45} className="text-slate-500" />
                      )}
                    </div>

                    <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#e9edf2] bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-lg">
                      <CheckCircle2 size={16} />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1 text-center sm:text-left">
                    <p className="text-[9px] font-bold tracking-[0.2em] text-slate-500">
                      DEVELOPER PROFILE
                    </p>

                    <h3 className="mt-2 break-words text-2xl font-extrabold tracking-tight text-[#172438] sm:text-3xl">
                      {user?.name || "Your Name"}
                    </h3>

                    <p className="mt-1 break-all text-xs text-slate-600">
                      {user?.email || "Your email address"}
                    </p>

                    <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/45 px-3 py-1.5 text-[10px] font-bold text-slate-700 shadow-sm">
                        <Sparkles size={12} className="text-blue-600" />
                        {experience}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/45 px-3 py-1.5 text-[10px] font-bold text-slate-700 shadow-sm">
                        <ShieldCheck size={12} className="text-teal-600" />
                        Let's Build Member
                      </span>
                    </div>
                  </div>
                </section>

                <MetallicDivider />

                <section>
                  <MetallicLabel icon={UserRound}>
                    ABOUT THE DEVELOPER
                  </MetallicLabel>

                  <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#344256]">
                    {formData.bio || "Your introduction will appear here."}
                  </p>
                </section>

                <MetallicDivider />

                <div className="grid gap-6 sm:grid-cols-2">
                  <section className="min-w-0">
                    <div className="mb-3 flex items-center gap-2">
                      <Code2 size={15} className="text-blue-700" />

                      <h4 className="text-[10px] font-extrabold tracking-[0.16em] text-slate-600">
                        TECH STACK
                      </h4>

                      <span className="ml-auto rounded-full border border-white/70 bg-white/40 px-2 py-0.5 text-[9px] font-bold text-slate-600">
                        {skills.length} SKILLS
                      </span>
                    </div>

                    {skills.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                          <span
                            key={skill}
                            className="max-w-full break-words rounded-lg border border-white/90 bg-gradient-to-b from-white/75 to-[#d5dde7]/80 px-2.5 py-1.5 text-[10px] font-bold text-[#344256] shadow-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500">No skills added.</p>
                    )}
                  </section>

                  <section className="min-w-0">
                    <MetallicLabel icon={GraduationCap}>
                      EDUCATION
                    </MetallicLabel>

                    {educationAdded ? (
                      <div className="space-y-2">
                        <p className="break-words text-sm font-bold text-[#26374c]">
                          {formData.college.name || "College not specified"}
                        </p>

                        {formData.college.branch && (
                          <p className="break-words text-xs text-slate-600">
                            {formData.college.branch}
                          </p>
                        )}

                        {formData.college.passingYear && (
                          <p className="text-[11px] font-semibold text-slate-600">
                            Class of {formData.college.passingYear}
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

                <MetallicDivider />

                <section>
                  <MetallicLabel icon={Link2}>DEVELOPER LINKS</MetallicLabel>

                  <div className="grid gap-2 sm:grid-cols-2">
                    <a
                      href={github?.href || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => {
                        if (!github) event.preventDefault();
                      }}
                      aria-label={
                        github
                          ? `Open GitHub profile ${github.label}`
                          : "GitHub profile not added"
                      }
                      className="flex min-w-0 items-center gap-2 rounded-xl border border-white/80 bg-white/35 px-3 py-2.5 transition-colors hover:bg-white/65"
                    >
                      <Code2 size={16} className="shrink-0 text-[#26374c]" />

                      <span className="min-w-0 flex-1 truncate text-[10px] font-semibold text-slate-700">
                        {github?.label || "GitHub not added"}
                      </span>

                      {github && (
                        <ExternalLink
                          size={12}
                          className="shrink-0 text-slate-500"
                        />
                      )}
                    </a>

                    <a
                      href={linkedin?.href || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => {
                        if (!linkedin) event.preventDefault();
                      }}
                      aria-label={
                        linkedin
                          ? `Open LinkedIn profile ${linkedin.label}`
                          : "LinkedIn profile not added"
                      }
                      className="flex min-w-0 items-center gap-2 rounded-xl border border-white/80 bg-white/35 px-3 py-2.5 transition-colors hover:bg-white/65"
                    >
                      <BriefcaseBusiness
                        size={16}
                        className="shrink-0 text-[#2867a5]"
                      />

                      <span className="min-w-0 flex-1 truncate text-[10px] font-semibold text-slate-700">
                        {linkedin?.label || "LinkedIn not added"}
                      </span>

                      {linkedin && (
                        <ExternalLink
                          size={12}
                          className="shrink-0 text-slate-500"
                        />
                      )}
                    </a>
                  </div>
                </section>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-500/25 pt-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-sm" />

                    <span className="text-[9px] font-bold tracking-[0.17em] text-slate-600">
                      DISCOVER · CONNECT · BUILD
                    </span>
                  </div>

                  <span className="text-[9px] font-bold tracking-[0.16em] text-slate-500">
                    BUILT TOGETHER.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-start gap-2 px-1">
          <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-teal-400" />

          <p className="text-[11px] leading-5 text-muted">
            This is a preview of your developer identity. Your profile will be
            available to other members after completion.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-surface/70 p-4 sm:p-5">
        <div className="mb-5">
          <h3 className="text-sm font-bold text-heading">
            Professional connections
          </h3>

          <p className="mt-1 text-xs leading-5 text-muted">
            Add links to your work. The metallic card above updates
            automatically as you enter them.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Code2 size={16} className="text-muted" />

              <span className="text-xs font-semibold text-heading">
                GitHub profile
              </span>

              <span className="text-[10px] text-muted">Optional</span>
            </div>

            <Input
              id="githubUrl"
              name="githubUrl"
              label=""
              type="url"
              value={formData.githubUrl}
              onChange={change}
              placeholder="https://github.com/your-username"
              autoComplete="url"
              error={errors.githubUrl}
              className="h-12 rounded-xl"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2">
              <BriefcaseBusiness size={16} className="text-muted" />

              <span className="text-xs font-semibold text-heading">
                LinkedIn profile
              </span>

              <span className="text-[10px] text-muted">Optional</span>
            </div>

            <Input
              id="linkedinUrl"
              name="linkedinUrl"
              label=""
              type="url"
              value={formData.linkedinUrl}
              onChange={change}
              placeholder="https://linkedin.com/in/your-profile"
              autoComplete="url"
              error={errors.linkedinUrl}
              className="h-12 rounded-xl"
            />
          </div>
        </div>
      </section>

      <div className="flex items-start gap-3 rounded-2xl border border-teal-400/15 bg-teal-400/[0.05] p-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400">
          <CheckCircle2 size={18} />
        </div>

        <div>
          <p className="text-xs font-bold text-heading">
            Your profile is almost ready.
          </p>

          <p className="mt-1 text-[11px] leading-5 text-muted">
            Review your metallic profile card, make any final changes, then
            select Complete profile to save your information and enter Let's
            Build.
          </p>
        </div>
      </div>
    </div>
  );
}
