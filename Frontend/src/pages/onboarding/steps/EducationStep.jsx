import { GraduationCap, Info } from "lucide-react";

import Input from "../../../components/common/Input.jsx";

export default function EducationStep({ form }) {
  const { formData, errors, change } = form;

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-2xl border border-blue-400/15 bg-blue-400/[0.05] p-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-400/10 text-blue-400">
          <Info size={17} />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-heading">
              Education is optional
            </p>

            <span className="rounded-full bg-blue-400/10 px-2 py-0.5 text-[10px] font-semibold text-blue-400">
              OPTIONAL
            </span>
          </div>

          <p className="mt-1 text-xs leading-5 text-muted">
            Share your academic background to help other developers understand
            your journey. You can continue without filling in these details.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            id="collegeName"
            name="college.name"
            label="College / University"
            type="text"
            value={formData.college.name}
            onChange={change}
            placeholder="e.g. Your college or university"
            autoComplete="organization"
            error={errors.collegeName}
            className="h-12 rounded-xl"
          />
        </div>

        <div className="sm:col-span-2">
          <Input
            id="branch"
            name="college.branch"
            label="Branch / Department"
            type="text"
            value={formData.college.branch}
            onChange={change}
            placeholder="e.g. Computer Science and Engineering"
            error={errors.branch}
            className="h-12 rounded-xl"
          />
        </div>

        <div>
          <Input
            id="passingYear"
            name="college.passingYear"
            label="Expected / Passing year"
            type="number"
            min="1950"
            max={new Date().getFullYear() + 10}
            value={formData.college.passingYear}
            onChange={change}
            placeholder="e.g. 2027"
            error={errors.passingYear}
            className="h-12 rounded-xl"
          />

          <p className="mt-2 text-[11px] leading-5 text-muted">
            Enter your graduation year.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-border-soft bg-surface-soft/40 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-400/15 bg-brand-500/10 text-brand-400">
            <GraduationCap size={19} />
          </div>

          <div>
            <p className="text-xs font-semibold text-heading">
              Your academic journey
            </p>

            <p className="mt-1 text-[11px] text-muted">
              These details will appear on your developer profile.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
