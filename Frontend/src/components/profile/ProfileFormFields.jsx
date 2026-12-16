import { Camera, Code2, GraduationCap, Link2, UserRound } from "lucide-react";

import Avatar from "../user/Avatar.jsx";

const fieldClass = `
  h-11 w-full rounded-xl
  border border-border
  bg-background
  px-3.5 py-2.5
  text-sm text-heading
  outline-none
  transition-colors
  placeholder:text-muted
  hover:border-brand-500/25
  focus:border-brand-500/50
  focus:ring-2 focus:ring-brand-500/10
`;

const textAreaClass = `
  w-full rounded-xl
  border border-border
  bg-background
  px-3.5 py-3
  text-sm text-heading
  outline-none
  transition-colors
  placeholder:text-muted
  hover:border-brand-500/25
  focus:border-brand-500/50
  focus:ring-2 focus:ring-brand-500/10
  resize-y
`;

function SectionHeading({ Icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-500/15 bg-brand-500/10 text-brand-400">
        <Icon size={17} />
      </div>

      <div className="min-w-0">
        <h3 className="text-sm font-bold text-heading">{title}</h3>

        <p className="mt-1 text-xs leading-5 text-muted">{description}</p>
      </div>
    </div>
  );
}

function Field({ id, label, error, hint, children }) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  const describedBy = [hint ? hintId : null, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-semibold text-heading"
      >
        {label}
      </label>

      {children({
        "aria-invalid": Boolean(error),
        "aria-describedby": describedBy || undefined,
      })}

      {hint && (
        <p id={hintId} className="mt-2 text-[11px] leading-5 text-muted">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 text-xs leading-5 text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default function ProfileFormFields({ form, userName }) {
  const { formData, existingImage, previewUrl, errors, change, changeImage } =
    form;

  if (!formData) {
    return null;
  }

  const currentImage = previewUrl || existingImage || "";

  const selectedImageName = formData.profilePicture?.name || "";

  return (
    <div className="space-y-8">
      {/* Profile picture */}
      <section>
        <SectionHeading
          Icon={Camera}
          title="Profile picture"
          description="Use a recognizable image for your developer identity."
        />

        <div className="flex flex-col gap-5 rounded-2xl border border-border-soft bg-background/50 p-4 sm:flex-row sm:items-center sm:p-5">
          <Avatar
            src={currentImage}
            name={userName}
            size="xl"
            className="h-20 w-20 text-xl ring-2 ring-border ring-offset-4 ring-offset-background sm:h-24 sm:w-24"
          />

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-heading">
              Your profile photo
            </p>

            <p className="mt-1 text-xs leading-5 text-muted">
              Choose a clear JPG, PNG, or WebP image. The maximum file size is 5
              MB.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <label
                htmlFor="profile-picture"
                className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface-soft focus-within:ring-2 focus-within:ring-brand-500/40"
              >
                <Camera size={15} />
                Change photo
              </label>

              <input
                id="profile-picture"
                name="profilePicture"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={changeImage}
                className="sr-only"
                aria-describedby={
                  errors.profilePicture
                    ? "profile-picture-error"
                    : "profile-picture-help"
                }
                aria-invalid={Boolean(errors.profilePicture)}
              />

              {selectedImageName && (
                <span className="max-w-full truncate text-xs text-muted">
                  {selectedImageName}
                </span>
              )}
            </div>

            <p
              id="profile-picture-help"
              className="mt-2 text-[11px] text-muted"
            >
              JPG, PNG, or WebP · Up to 5 MB
            </p>

            {errors.profilePicture && (
              <p
                id="profile-picture-error"
                role="alert"
                className="mt-2 text-xs text-red-400"
              >
                {errors.profilePicture}
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="h-px bg-border-soft" />

      {/* About */}
      <section>
        <SectionHeading
          Icon={UserRound}
          title="Personal introduction"
          description="Give people a quick idea of who you are and what you enjoy building."
        />

        <Field
          id="bio"
          label="Developer bio"
          error={errors.bio}
          hint="Keep it clear and useful. Mention your interests, current focus, or the kind of products you like building."
        >
          {(accessibilityProps) => (
            <textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={change}
              rows={5}
              maxLength={500}
              placeholder="Tell developers about yourself, your interests, and what you enjoy building..."
              className={`${textAreaClass} min-h-32`}
              {...accessibilityProps}
            />
          )}
        </Field>

        <p className="mt-2 text-right text-[11px] tabular-nums text-muted">
          {formData.bio.length}/500 characters
        </p>
      </section>

      <div className="h-px bg-border-soft" />

      {/* Skills and experience */}
      <section>
        <SectionHeading
          Icon={Code2}
          title="Technical expertise"
          description="Show the technologies and tools you work with."
        />

        <div className="space-y-5">
          <Field
            id="skills"
            label="Skills"
            error={errors.skills}
            hint="Separate skills with commas. For example: React, Node.js, Java, MongoDB."
          >
            {(accessibilityProps) => (
              <input
                id="skills"
                name="skills"
                type="text"
                value={formData.skills}
                onChange={change}
                placeholder="React, Node.js, Python..."
                className={fieldClass}
                {...accessibilityProps}
              />
            )}
          </Field>

          <Field
            id="experience"
            label="Experience level"
            error={errors.experience}
          >
            {(accessibilityProps) => (
              <select
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={change}
                className={fieldClass}
                {...accessibilityProps}
              >
                <option value="Beginner">Beginner</option>

                <option value="Intermediate">Intermediate</option>

                <option value="Advanced">Advanced</option>
              </select>
            )}
          </Field>
        </div>
      </section>

      <div className="h-px bg-border-soft" />

      {/* Education */}
      <section>
        <SectionHeading
          Icon={GraduationCap}
          title="Education"
          description="Share your academic background. These details are optional unless you start filling in this section."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id="college-name"
            label="College / Institution"
            error={errors.collegeName}
          >
            {(accessibilityProps) => (
              <input
                id="college-name"
                name="college.name"
                type="text"
                value={formData.college.name}
                onChange={change}
                placeholder="Institution name"
                className={fieldClass}
                {...accessibilityProps}
              />
            )}
          </Field>

          <Field
            id="college-branch"
            label="Branch / Department"
            error={errors.branch}
          >
            {(accessibilityProps) => (
              <input
                id="college-branch"
                name="college.branch"
                type="text"
                value={formData.college.branch}
                onChange={change}
                placeholder="Computer Science"
                className={fieldClass}
                {...accessibilityProps}
              />
            )}
          </Field>
        </div>

        <div className="mt-5 max-w-xs">
          <Field
            id="college-passing-year"
            label="Passing year"
            error={errors.passingYear}
            hint="Enter a year between 2000 and 2100."
          >
            {(accessibilityProps) => (
              <input
                id="college-passing-year"
                name="college.passingYear"
                type="number"
                inputMode="numeric"
                min="2000"
                max="2100"
                step="1"
                value={formData.college.passingYear}
                onChange={change}
                placeholder="2027"
                className={fieldClass}
                {...accessibilityProps}
              />
            )}
          </Field>
        </div>
      </section>

      <div className="h-px bg-border-soft" />

      {/* Professional links */}
      <section>
        <SectionHeading
          Icon={Link2}
          title="Professional links"
          description="Let other developers explore your work and connect with you."
        />

        <div className="space-y-5">
          <Field
            id="github-url"
            label="GitHub profile"
            error={errors.githubUrl}
            hint="Use a link from github.com."
          >
            {(accessibilityProps) => (
              <input
                id="github-url"
                name="githubUrl"
                type="url"
                inputMode="url"
                autoComplete="url"
                value={formData.githubUrl}
                onChange={change}
                placeholder="https://github.com/username"
                className={fieldClass}
                {...accessibilityProps}
              />
            )}
          </Field>

          <Field
            id="linkedin-url"
            label="LinkedIn profile"
            error={errors.linkedinUrl}
            hint="Use a link from linkedin.com."
          >
            {(accessibilityProps) => (
              <input
                id="linkedin-url"
                name="linkedinUrl"
                type="url"
                inputMode="url"
                autoComplete="url"
                value={formData.linkedinUrl}
                onChange={change}
                placeholder="https://www.linkedin.com/in/username"
                className={fieldClass}
                {...accessibilityProps}
              />
            )}
          </Field>
        </div>
      </section>
    </div>
  );
}
