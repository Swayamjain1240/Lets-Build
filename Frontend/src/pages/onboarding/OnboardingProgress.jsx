import { Check } from "lucide-react";

export default function OnboardingProgress({
  steps,
  currentStep,
  onStepChange,
}) {
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="mb-5 rounded-2xl border border-border bg-surface/65 p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-heading">Your progress</p>

          <p className="mt-1 text-[11px] text-muted">
            {steps.length - currentStep - 1 === 0
              ? "Final step — almost there."
              : `${steps.length - currentStep - 1} steps remaining`}
          </p>
        </div>

        <span className="rounded-full border border-brand-400/20 bg-brand-500/10 px-3 py-1.5 text-xs font-semibold text-brand-400">
          {Math.round(progress)}%
        </span>
      </div>

      <div
        className="h-2 overflow-hidden rounded-full bg-surface-soft"
        role="progressbar"
        aria-label="Onboarding progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        aria-valuetext={`Step ${currentStep + 1} of ${steps.length}`}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-700 transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <nav
        aria-label="Onboarding steps"
        className="mt-5 grid grid-cols-4 gap-1 sm:gap-3"
      >
        {steps.map((item, index) => {
          const completed = index < currentStep;
          const active = index === currentStep;
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              type="button"
              onClick={() => {
                if (completed) {
                  onStepChange?.(index);
                }
              }}
              disabled={!completed}
              aria-current={active ? "step" : undefined}
              className={`group flex min-w-0 items-center gap-2 rounded-xl px-1.5 py-2 text-left transition-colors sm:px-2 ${
                active
                  ? "bg-brand-500/10"
                  : completed
                    ? "hover:bg-surface-hover"
                    : "opacity-65"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                  active
                    ? "bg-brand-500 text-white shadow-lg shadow-blue-900/20"
                    : completed
                      ? "bg-teal-400/15 text-teal-400"
                      : "border border-border bg-surface-soft text-muted"
                }`}
              >
                {completed ? <Check size={15} /> : <Icon size={15} />}
              </span>

              <span className="hidden min-w-0 sm:block">
                <span
                  className={`block truncate text-[11px] font-semibold ${
                    active ? "text-heading" : "text-muted"
                  }`}
                >
                  {item.title}
                </span>

                <span className="mt-0.5 block text-[10px] text-muted">
                  {completed
                    ? "Completed"
                    : active
                      ? "In progress"
                      : `Step ${index + 1}`}
                </span>
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
