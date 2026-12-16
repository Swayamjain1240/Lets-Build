import { useRef, useState } from "react";
import { CheckCircle2, ImagePlus, UserRound, X } from "lucide-react";

export default function AboutYouStep({ form, user }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const {
    formData,
    errors,
    previewUrl,
    change,
    changeImage,
    selectImage,
    removeImage,
  } = form;

  const imageSource = previewUrl || user?.profilePicture;

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (file) {
      selectImage(file);
    }
  };

  const handleRemoveSelection = () => {
    removeImage();

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-7">
      <section className="rounded-2xl border border-border-soft bg-surface-soft/50 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-400/15 bg-teal-400/10 text-teal-400">
            <CheckCircle2 size={19} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold tracking-wide text-muted">
                ACCOUNT NAME
              </p>

              <span className="rounded-full bg-teal-400/10 px-2 py-0.5 text-[10px] font-semibold text-teal-400">
                Already saved
              </span>
            </div>

            <p className="mt-1 text-lg font-bold text-heading">
              {user?.name || "Your account name"}
            </p>

            <p className="mt-1 break-all text-xs text-muted">
              {user?.email || ""}
            </p>

            <p className="mt-3 text-xs leading-5 text-muted">
              Your name came from signup, so you don't need to enter it again
              here.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-heading">
              Profile picture
              <span className="ml-2 text-xs font-normal text-muted">
                Optional
              </span>
            </h3>

            <p className="mt-1 text-xs text-muted">
              Add a photo so other developers can recognize you.
            </p>
          </div>

          {imageSource && (
            <span className="hidden items-center gap-1 text-[11px] font-medium text-teal-400 sm:inline-flex">
              <CheckCircle2 size={13} />
              Preview ready
            </span>
          )}
        </div>

        <div
          onDragEnter={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={(event) => {
            event.preventDefault();

            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsDragging(false);
            }
          }}
          onDrop={handleDrop}
          className={`rounded-2xl border border-dashed p-4 transition-colors sm:p-5 ${
            isDragging
              ? "border-brand-400 bg-brand-500/10"
              : "border-border bg-surface-soft/40 hover:border-brand-400/35"
          }`}
        >
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface">
              {imageSource ? (
                <img
                  src={imageSource}
                  alt="Your profile preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={34} className="text-muted" />
              )}
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <p className="text-sm font-semibold text-heading">
                {formData.profilePicture
                  ? "New photo selected"
                  : imageSource
                    ? "Your current photo"
                    : "Add a profile photo"}
              </p>

              <p className="mt-1 text-xs leading-5 text-muted">
                Drag and drop an image here, or browse your device.
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-9 items-center gap-2 rounded-lg bg-brand-500 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <ImagePlus size={15} />
                  {imageSource ? "Change photo" : "Choose photo"}
                </button>

                {formData.profilePicture && (
                  <button
                    type="button"
                    onClick={handleRemoveSelection}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-muted transition-colors hover:bg-surface-hover hover:text-heading"
                  >
                    <X size={14} />
                    Remove selection
                  </button>
                )}
              </div>

              <p className="mt-2 text-[11px] text-muted">
                JPG, PNG or WebP · Maximum 5 MB
              </p>
            </div>
          </div>

          <input
            ref={fileInputRef}
            id="profilePicture"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={changeImage}
            aria-invalid={Boolean(errors.profilePicture)}
            aria-describedby={
              errors.profilePicture ? "profilePicture-error" : undefined
            }
            className="sr-only"
          />
        </div>

        {errors.profilePicture && (
          <p id="profilePicture-error" className="mt-2 text-xs text-danger">
            {errors.profilePicture}
          </p>
        )}
      </section>

      <section>
        <div className="mb-2 flex items-center justify-between gap-3">
          <label htmlFor="bio" className="text-sm font-semibold text-heading">
            About yourself
            <span className="ml-1 text-danger">*</span>
          </label>

          <span className="text-[11px] text-muted">Short introduction</span>
        </div>

        <textarea
          id="bio"
          name="bio"
          rows={5}
          maxLength={500}
          required
          value={formData.bio}
          onChange={change}
          placeholder="I'm a developer who enjoys building web applications, exploring new technologies and collaborating on meaningful projects..."
          aria-invalid={Boolean(errors.bio)}
          aria-describedby={errors.bio ? "bio-error" : "bio-help"}
          className={`w-full resize-y rounded-xl border bg-surface px-4 py-3.5 text-sm leading-6 text-heading outline-none transition-colors placeholder:text-muted/75 focus:ring-2 focus:ring-brand-500/10 ${
            errors.bio
              ? "border-danger focus:border-danger"
              : "border-border focus:border-brand-500/60"
          }`}
        />

        <div className="mt-2 flex items-start justify-between gap-3">
          <div>
            {errors.bio ? (
              <p id="bio-error" className="text-xs text-danger">
                {errors.bio}
              </p>
            ) : (
              <p id="bio-help" className="text-xs leading-5 text-muted">
                Share what you enjoy building and what interests you.
              </p>
            )}
          </div>

          <span className="shrink-0 text-xs tabular-nums text-muted">
            {formData.bio.length}/500
          </span>
        </div>
      </section>
    </div>
  );
}
