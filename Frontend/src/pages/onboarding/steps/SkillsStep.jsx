
import { useState } from "react";
import {
  BookOpen,
  Check,
  Code2,
  Plus,
  Rocket,
  X,
} from "lucide-react";

import { getOnboardingSkills } from "../../../utils/onboardingValidation.js";

const suggestedSkills = [
  "Java",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "MongoDB",
  "Docker",
  "Kotlin",
  "Git",
];

const experienceOptions = [
  {
    value: "Beginner",
    title: "Beginner",
    description: "Learning fundamentals and building projects.",
    icon: BookOpen,
  },
  {
    value: "Intermediate",
    title: "Intermediate",
    description: "Building independently and collaborating.",
    icon: Code2,
  },
  {
    value: "Advanced",
    title: "Advanced",
    description: "Designing systems and solving complex problems.",
    icon: Rocket,
  },
];

export default function SkillsStep({ form }) {
  const { formData, errors, setFieldValue } = form;

  const [skillDraft, setSkillDraft] = useState("");

  const skills = getOnboardingSkills(formData.skills);

  const addSkill = (value) => {
    const normalizedSkill = String(value)
      .replace(/,/g, " ")
      .trim()
      .replace(/\s+/g, " ");

    if (!normalizedSkill) return;

    const alreadyExists = skills.some(
      (skill) =>
        skill.toLowerCase() === normalizedSkill.toLowerCase(),
    );

    if (alreadyExists) {
      setSkillDraft("");
      return;
    }

    setFieldValue(
      "skills",
      [...skills, normalizedSkill].join(", "),
    );

    setSkillDraft("");
  };

  const removeSkill = (skillToRemove) => {
    const updatedSkills = skills.filter(
      (skill) => skill !== skillToRemove,
    );

    setFieldValue("skills", updatedSkills.join(", "));
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addSkill(skillDraft);
    }

    if (
      event.key === "Backspace" &&
      !skillDraft &&
      skills.length > 0
    ) {
      removeSkill(skills[skills.length - 1]);
    }
  };

  const handlePaste = (event) => {
    const pastedText = event.clipboardData.getData("text");

    if (!pastedText.includes(",")) return;

    event.preventDefault();

    pastedText
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean)
      .forEach(addSkill);
  };

  const availableSuggestions = suggestedSkills.filter(
    (suggestion) =>
      !skills.some(
        (skill) =>
          skill.toLowerCase() === suggestion.toLowerCase(),
      ),
  );

  return (
    <div className="space-y-8">
      <section>
        <div className="mb-3">
          <label
            htmlFor="skills"
            className="text-sm font-semibold text-heading"
          >
            What technologies do you work with?
            <span className="ml-1 text-danger">*</span>
          </label>

          <p className="mt-1 text-xs leading-5 text-muted">
            Add your technical skills one at a time. You can enter your
            own skills or use the suggestions.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-3 transition-colors focus-within:border-brand-400/60 focus-within:ring-2 focus-within:ring-brand-500/10">
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-brand-400/20 bg-brand-500/10 py-1.5 pl-3 pr-1.5 text-xs font-medium text-brand-400"
              >
                <span className="max-w-[180px] truncate">
                  {skill}
                </span>

                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  aria-label={`Remove ${skill}`}
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-brand-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <X size={13} />
                </button>
              </span>
            ))}

            <input
              id="skills"
              name="skills"
              type="text"
              value={skillDraft}
              onChange={(event) => setSkillDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              onPaste={handlePaste}
              placeholder={
                skills.length
                  ? "Add another skill..."
                  : "Type a skill, e.g. React"
              }
              autoComplete="off"
              aria-invalid={Boolean(errors.skills)}
              aria-describedby={
                errors.skills ? "skills-error" : "skills-help"
              }
              className="min-w-[130px] flex-1 bg-transparent px-2 py-2 text-sm text-heading outline-none placeholder:text-muted"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border-soft pt-3">
            <p
              id="skills-help"
              className="text-[11px] text-muted"
            >
              Press Enter or select Add to create a skill.
            </p>

            <button
              type="button"
              onClick={() => addSkill(skillDraft)}
              disabled={!skillDraft.trim()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500/10 px-3 py-1.5 text-xs font-semibold text-brand-400 transition-colors hover:bg-brand-500/20 disabled:pointer-events-none disabled:opacity-40"
            >
              <Plus size={14} />
              Add skill
            </button>
          </div>
        </div>

        {errors.skills && (
          <p
            id="skills-error"
            className="mt-2 text-xs text-danger"
          >
            {errors.skills}
          </p>
        )}

        {availableSuggestions.length > 0 && (
          <div className="mt-5">
            <p className="mb-3 text-xs font-semibold text-muted">
              QUICK ADD
            </p>

            <div className="flex flex-wrap gap-2">
              {availableSuggestions.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => addSkill(skill)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-soft/60 px-3 py-2 text-xs font-medium text-body transition-all hover:border-brand-400/40 hover:bg-brand-500/10 hover:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <Plus size={12} />
                  {skill}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <section>
        <div className="mb-3">
          <label className="text-sm font-semibold text-heading">
            How would you describe your experience?
          </label>

          <p className="mt-1 text-xs text-muted">
            Choose the level that best describes your current journey.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {experienceOptions.map((option) => {
            const Icon = option.icon;
            const selected = formData.experience === option.value;

            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  setFieldValue("experience", option.value)
                }
                className={`relative flex min-h-[148px] flex-col rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 ${
                  selected
                    ? "border-brand-400/60 bg-brand-500/10 shadow-lg shadow-blue-900/10"
                    : "border-border bg-surface-soft/40 hover:border-brand-400/30 hover:bg-surface"
                }`}
              >
                {selected && (
                  <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-white">
                    <Check size={12} />
                  </span>
                )}

                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    selected
                      ? "bg-brand-500/15 text-brand-400"
                      : "bg-surface-soft text-muted"
                  }`}
                >
                  <Icon size={19} />
                </span>

                <span className="mt-4 text-sm font-semibold text-heading">
                  {option.title}
                </span>

                <span className="mt-1 text-[11px] leading-5 text-muted">
                  {option.description}
                </span>
              </button>
            );
          })}
        </div>

        {errors.experience && (
          <p className="mt-2 text-xs text-danger">
            {errors.experience}
          </p>
        )}
      </section>
    </div>
  );
}
