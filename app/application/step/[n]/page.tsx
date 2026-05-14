"use client";

import { use, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

// weight = proportional bar width (sum = 100)
// fieldCount drives the realistic size difference between steps
const STEPS = [
  {
    label: "General Information",
    shortLabel: "General",
    detail: "Basic info",
    time: "2 min",
    weight: 18,
    fieldCount: 4,
  },
  {
    label: "Financial Information",
    shortLabel: "Financial",
    detail: "Income & residency",
    time: "4 min",
    weight: 40,
    fieldCount: 8,
  },
  {
    label: "Qualification Questions",
    shortLabel: "Qualifications",
    detail: "Profile & activities",
    time: "2 min",
    weight: 28,
    fieldCount: 6,
  },
  {
    label: "Attestation & Disclaimer",
    shortLabel: "Confirm",
    detail: "Review & submit",
    time: "1 min",
    weight: 14,
    fieldCount: 4,
  },
];

// Step 1 starts at 50% because Full Name + Student ID are pre-filled (2/4)
const STEP_INITIAL_PERCENT: Record<number, number> = {
  1: 50,
  2: 0,
  3: 0,
  4: 0,
};

/* ── Multi-step progress indicator ────────────────────────── */

function StepProgressIndicator({
  stepNum,
  progressPercent,
}: {
  stepNum: number;
  progressPercent: number;
}) {
  return (
    <div className="mb-8" aria-label="Application progress">
      <div className="flex gap-2.5 items-start">
        {STEPS.map((step, i) => {
          const num = i + 1;
          const isCompleted = num < stepNum;
          const isActive = num === stepNum;
          const isFuture = num > stepNum;
          const fillPercent = isCompleted ? 100 : isActive ? progressPercent : 0;

          return (
            <div
              key={step.shortLabel}
              className="group min-w-0"
              style={{ flex: step.weight }}
            >
              {/* Step number + label row */}
              <div className="flex items-center gap-1.5 mb-2">
                {/* Indicator dot */}
                <div
                  className="flex-shrink-0 w-[18px] h-[18px] rounded-full flex items-center justify-center text-[10px] font-bold leading-none transition-all duration-300"
                  style={
                    isCompleted
                      ? { background: "#4CAF50", color: "#fff" }
                      : isActive
                      ? {
                          background: "#E8820C",
                          color: "#fff",
                          boxShadow: "0 0 0 3px rgba(232,130,12,0.18)",
                        }
                      : {
                          border: "1.5px solid #DDDDDD",
                          color: "#888888",
                          background: "#fff",
                        }
                  }
                  aria-hidden
                >
                  {isCompleted ? "✓" : num}
                </div>

                {/* Label — hidden on mobile for future steps */}
                <span
                  className={`text-xs font-medium truncate transition-colors duration-200 ${
                    isActive
                      ? "text-primary"
                      : isCompleted
                      ? "text-foreground"
                      : "text-muted-foreground"
                  } ${isFuture ? "hidden sm:block" : ""}`}
                >
                  {step.shortLabel}
                </span>

                {/* Time — right side, active step only */}
                {isActive && (
                  <span className="hidden sm:block text-[11px] text-muted-foreground ml-auto flex-shrink-0 tabular-nums">
                    {step.time}
                  </span>
                )}
              </div>

              {/* Progress track */}
              <div
                className="h-1.5 rounded-full overflow-hidden transition-colors duration-300"
                style={{
                  background: isActive
                    ? "rgba(232, 130, 12, 0.15)"
                    : isFuture
                    ? "#E8E8E8"
                    : "#E0E0E0",
                }}
                role="progressbar"
                aria-valuenow={fillPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${step.label} — ${fillPercent}% complete`}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${fillPercent}%`,
                    background: isCompleted ? "#4CAF50" : "#E8820C",
                    transition: "width 0.45s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                />
              </div>

              {/* Percentage label — active step only, desktop */}
              <div className="h-4 mt-1 flex justify-end">
                {isActive && progressPercent > 0 && (
                  <span
                    className="text-[11px] tabular-nums font-medium hidden sm:block"
                    style={{ color: "#E8820C" }}
                  >
                    {progressPercent}%
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Shared form helpers ───────────────────────────────────── */

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-xs mt-1" style={{ color: "#D32F2F" }}>
      {message}
    </p>
  );
}

function Label({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium mb-1">
      {children}
    </label>
  );
}

function TextInput({
  id,
  defaultValue,
  placeholder,
}: {
  id: string;
  defaultValue?: string;
  placeholder?: string;
}) {
  return (
    <input
      id={id}
      type="text"
      defaultValue={defaultValue}
      placeholder={placeholder}
      className="w-full border border-border rounded-lg px-3 py-2.5 text-sm bg-background shadow-xs focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-shadow"
    />
  );
}

function NextButton({
  onClick,
  label = "Next",
  disabled = false,
}: {
  onClick: () => void;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <Button
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className="h-10 px-6"
      aria-disabled={disabled}
    >
      {label}
    </Button>
  );
}

/* ── Step 1 — General Information ─────────────────────────── */
// 4 fields: fullName (pre-filled), studentId (pre-filled), isNewStudent, isCoop → starts 50%

function Step1Form({
  onNext,
  onProgressChange,
}: {
  onNext: () => void;
  onProgressChange: (p: number) => void;
}) {
  const [isNewStudent, setIsNewStudent] = useState("");
  const [isCoop, setIsCoop] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const answered = 2 + (isNewStudent ? 1 : 0) + (isCoop ? 1 : 0);
    onProgressChange(Math.round((answered / 4) * 100));
  }, [isNewStudent, isCoop, onProgressChange]);

  const handleNext = () => {
    const errs: Record<string, string> = {};
    if (!isNewStudent) errs.isNewStudent = "Please select an option";
    if (!isCoop) errs.isCoop = "Please select an option";
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    onNext();
  };

  const clearError = (key: string) =>
    setErrors((prev) => ({ ...prev, [key]: "" }));

  return (
    <div>
      <h2 className="text-xl font-semibold tracking-tight mb-1">Let's start with the basics</h2>
      <p className="text-sm text-muted-foreground mb-6">
        This helps us match you to scholarships you're eligible for
      </p>

      <div className="space-y-5">
        <div>
          <Label htmlFor="fullName">Full Name</Label>
          <TextInput id="fullName" defaultValue="Emily McTesterson" />
        </div>

        <div>
          <Label htmlFor="studentId">Student ID</Label>
          <TextInput id="studentId" defaultValue="500123456" />
        </div>

        <fieldset>
          <legend className="text-sm font-medium mb-2">
            Are you a new incoming student enrolling for the first time?
          </legend>
          <div className="space-y-2">
            {["Yes", "No"].map((opt) => (
              <label key={opt} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="isNewStudent"
                  value={opt}
                  checked={isNewStudent === opt}
                  onChange={(e) => {
                    setIsNewStudent(e.target.value);
                    clearError("isNewStudent");
                  }}
                  className="accent-primary"
                />
                <span className="text-sm">{opt}</span>
              </label>
            ))}
          </div>
          <FieldError message={errors.isNewStudent} />
        </fieldset>

        <fieldset>
          <legend className="text-sm font-medium mb-2">
            Are you on a co-op/work term this semester?
          </legend>
          <div className="space-y-2">
            {["Yes", "No"].map((opt) => (
              <label key={opt} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="isCoop"
                  value={opt}
                  checked={isCoop === opt}
                  onChange={(e) => {
                    setIsCoop(e.target.value);
                    clearError("isCoop");
                  }}
                  className="accent-primary"
                />
                <span className="text-sm">{opt}</span>
              </label>
            ))}
          </div>
          <FieldError message={errors.isCoop} />
          {isCoop === "Yes" && (
            <p className="mt-2 text-sm text-muted-foreground">
              Note: Awards requiring full-time enrollment may not apply to you
              this semester.
            </p>
          )}
        </fieldset>
      </div>

      <div className="mt-8">
        <NextButton onClick={handleNext} />
      </div>
    </div>
  );
}

/* ── Step 2 — Financial Information ───────────────────────── */
// 8 fields: needBased, income, tuition, otherFunding (conditional), residency

const RESIDENCY_OPTIONS = [
  "I have lived in Ontario for 12 consecutive months",
  "I am a new Ontario resident (less than 12 months)",
  "I am an international student",
  "I am a Canadian student from outside Ontario",
];

function Step2Form({
  onNext,
  onProgressChange,
}: {
  onNext: () => void;
  onProgressChange: (p: number) => void;
}) {
  const [needBased, setNeedBased] = useState("");
  const [income, setIncome] = useState("");
  const [tuition, setTuition] = useState("");
  const [otherFunding, setOtherFunding] = useState("");
  const [residency, setResidency] = useState("");

  useEffect(() => {
    if (needBased === "yes") {
      // 5 required: needBased + income + tuition + otherFunding + residency
      const answered =
        1 +
        (income ? 1 : 0) +
        (tuition ? 1 : 0) +
        (otherFunding ? 1 : 0) +
        (residency ? 1 : 0);
      onProgressChange(Math.round((answered / 5) * 100));
    } else if (needBased === "no") {
      // Skipping budget: just needBased + residency = 2 fields
      onProgressChange(Math.round(((1 + (residency ? 1 : 0)) / 2) * 100));
    } else {
      onProgressChange(0);
    }
  }, [needBased, income, tuition, otherFunding, residency, onProgressChange]);

  return (
    <div>
      <h2 className="text-xl font-semibold tracking-tight mb-1">Tell us about your finances</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Only used to match you with need-based awards. You can skip this if it
        doesn't apply.
      </p>

      <div className="space-y-6">
        <fieldset>
          <legend className="sr-only">Need-based awards preference</legend>
          <div className="space-y-2">
            {[
              { value: "yes", label: "Yes — consider me for need-based awards" },
              { value: "no", label: "No — skip this section" },
            ].map(({ value, label }) => (
              <label
                key={value}
                className={`flex items-start gap-3 p-3 border rounded cursor-pointer transition-colors duration-150 ${
                  needBased === value
                    ? "border-primary bg-yellow-bg"
                    : "border-border hover:bg-muted/50"
                }`}
              >
                <input
                  type="radio"
                  name="needBased"
                  value={value}
                  checked={needBased === value}
                  onChange={() => setNeedBased(value)}
                  className="mt-0.5 accent-primary"
                />
                <span className="text-sm">{label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {needBased === "yes" && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="income">Annual household income</Label>
              <input
                id="income"
                type="text"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                placeholder="e.g. $45,000"
                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm bg-background shadow-xs focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-shadow"
              />
            </div>
            <div>
              <label htmlFor="tuition" className="block text-sm font-medium mb-1">
                Tuition and ancillary fees{" "}
                <span className="text-muted-foreground font-normal text-xs">
                  Imported from MyServiceHub
                </span>
              </label>
              <input
                id="tuition"
                type="text"
                value={tuition}
                onChange={(e) => setTuition(e.target.value)}
                placeholder="e.g. $8,500"
                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm bg-background shadow-xs focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-shadow"
              />
            </div>
            <div>
              <Label htmlFor="otherFunding">
                Other funding sources (OSAP, bursaries, etc.)
              </Label>
              <input
                id="otherFunding"
                type="text"
                value={otherFunding}
                onChange={(e) => setOtherFunding(e.target.value)}
                placeholder="e.g. $6,000"
                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm bg-background shadow-xs focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-shadow"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              This information is self-reported and used only for award
              eligibility assessment
            </p>
          </div>
        )}

        {needBased === "no" && (
          <p className="text-sm text-muted-foreground bg-gray-50 border border-border rounded px-3 py-2">
            No problem — you'll still be matched to merit-based awards
          </p>
        )}

        <fieldset>
          <legend className="text-sm font-medium mb-2">
            Which best describes your Ontario residency?
          </legend>
          <div className="space-y-2">
            {RESIDENCY_OPTIONS.map((opt) => (
              <label key={opt} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="residency"
                  value={opt}
                  checked={residency === opt}
                  onChange={() => setResidency(opt)}
                  className="accent-primary"
                />
                <span className="text-sm">{opt}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-8">
        <NextButton onClick={onNext} />
      </div>
    </div>
  );
}

/* ── Step 3 — Qualification Questions ─────────────────────── */
// 6 fields: identity, racialized (conditional), involvement, international

const IDENTITY_OPTIONS = [
  "I do not self-identify with any of the following",
  "Person with a disability",
  "First Nations, Métis or Inuit person",
  "Member of a racialized group",
  "Member of the 2SLGBTQ+ community",
  "Woman",
  "Prefer not to answer",
];

const RACIALIZED_OPTIONS = [
  "Black", "Chinese", "Filipino", "Japanese", "Korean",
  "Latin American", "Mixed", "South Asian", "Southeast Asian",
  "West Asian", "Other",
];

const INVOLVEMENT_OPTIONS = [
  "I am an active member of a Varsity Athletics team or competitive club",
  "I am an active member of a student organization on campus",
  "I volunteer for an organization outside the university community",
  "I demonstrate leadership through extracurricular involvement",
  "None of the above",
];

function Step3Form({
  onNext,
  onProgressChange,
}: {
  onNext: () => void;
  onProgressChange: (p: number) => void;
}) {
  const [identity, setIdentity] = useState("");
  const [racializedCategory, setRacializedCategory] = useState("");
  const [involvement, setInvolvement] = useState<string[]>([]);
  const [international, setInternational] = useState("");

  const showRacialized = identity === "Member of a racialized group";

  useEffect(() => {
    const total = showRacialized ? 4 : 3; // identity, [racialized], involvement, international
    const answered =
      (identity ? 1 : 0) +
      (showRacialized && racializedCategory ? 1 : 0) +
      (involvement.length > 0 ? 1 : 0) +
      (international ? 1 : 0);
    onProgressChange(Math.round((answered / total) * 100));
  }, [identity, racializedCategory, showRacialized, involvement.length, international, onProgressChange]);

  const toggleInvolvement = (opt: string) => {
    if (opt === "None of the above") {
      setInvolvement((prev) =>
        prev.includes(opt) ? [] : ["None of the above"]
      );
    } else {
      setInvolvement((prev) => {
        const without = prev.filter((o) => o !== "None of the above");
        return without.includes(opt)
          ? without.filter((o) => o !== opt)
          : [...without, opt];
      });
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold tracking-tight mb-1">A bit more about you</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Your answers help match you to specific awards
      </p>

      <div className="space-y-8">
        <div>
          <h3 className="text-sm font-semibold mb-1">Identity & Equity</h3>
          <p className="text-xs text-muted-foreground mb-3">
            Toronto Metropolitan promotes access for equity-deserving groups.
            Select any that apply, or choose 'Prefer not to answer'.
          </p>
          <div className="space-y-3">
            <div>
              <Label htmlFor="identity">
                Do you self-identify as one or more of the following?
              </Label>
              <select
                id="identity"
                value={identity}
                onChange={(e) => {
                  setIdentity(e.target.value);
                  setRacializedCategory("");
                }}
                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm bg-background shadow-xs focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-shadow"
              >
                <option value="">Select an option</option>
                {IDENTITY_OPTIONS.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            {showRacialized && (
              <div>
                <Label htmlFor="racializedCategory">
                  Please select a racialized category
                </Label>
                <select
                  id="racializedCategory"
                  value={racializedCategory}
                  onChange={(e) => setRacializedCategory(e.target.value)}
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm bg-background shadow-xs focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-shadow"
                >
                  <option value="">Select a category</option>
                  {RACIALIZED_OPTIONS.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-3">Involvement</h3>
          <fieldset>
            <legend className="sr-only">Extracurricular involvement</legend>
            <div className="space-y-2">
              {INVOLVEMENT_OPTIONS.map((opt) => (
                <label key={opt} className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={involvement.includes(opt)}
                    onChange={() => toggleInvolvement(opt)}
                    className="mt-0.5 accent-primary"
                  />
                  <span className="text-sm">{opt}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-3">International Activity</h3>
          <fieldset>
            <legend className="text-sm mb-2">
              Are you planning to travel internationally for academic purposes?
            </legend>
            <div className="space-y-2">
              {["Yes", "No"].map((opt) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="international"
                    value={opt}
                    checked={international === opt}
                    onChange={() => setInternational(opt)}
                    className="accent-primary"
                  />
                  <span className="text-sm">{opt}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="mt-8">
        <NextButton onClick={onNext} />
      </div>
    </div>
  );
}

/* ── Step 4 — Attestation & Disclaimer ────────────────────── */
// 4 fields: 4 attestation checkboxes

const ATTESTATIONS = [
  "All information I have provided is accurate and complete to the best of my knowledge",
  "I understand that falsification or misrepresentation may result in disqualification from all awards",
  "I understand that submitting an application does not guarantee receipt of an award",
  "I understand that award information including my name and program of study may be shared with donors",
];

const DISCLAIMER =
  "By submitting this application, you confirm that all information provided is accurate and complete. You understand that any falsification or misrepresentation may result in disqualification from all awards and scholarships offered through this portal. You acknowledge that submitting an application does not guarantee receipt of an award. Award decisions are made at the discretion of the selection committee based on eligibility criteria and available funding. You further understand that award information, including your name and program of study, may be shared with donors for the purpose of award recognition and stewardship. You consent to the collection, use, and disclosure of your personal information in accordance with the university's privacy policy and applicable privacy legislation. This application is subject to the terms and conditions set out by the scholarship administration office, and you agree to comply with all requirements of awards for which you are selected.";

function Step4Form({
  onNext,
  onProgressChange,
}: {
  onNext: () => void;
  onProgressChange: (p: number) => void;
}) {
  const [checked, setChecked] = useState([false, false, false, false]);
  const allChecked = checked.every(Boolean);

  useEffect(() => {
    const answered = checked.filter(Boolean).length;
    onProgressChange(Math.round((answered / 4) * 100));
  }, [checked, onProgressChange]);

  const toggle = (i: number) =>
    setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  return (
    <div>
      <h2 className="text-xl font-semibold tracking-tight mb-1">A few things to confirm</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Please read and check each statement before submitting
      </p>

      <div className="space-y-3 mb-4">
        {ATTESTATIONS.map((text, i) => (
          <label key={text} className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={checked[i]}
              onChange={() => toggle(i)}
              className="mt-0.5 accent-primary"
              aria-label={text}
            />
            <span className="text-sm">{text}</span>
          </label>
        ))}
      </div>

      <hr className="border-border my-4" />

      <p className="text-xs text-muted-foreground mb-2">Full policy text</p>
      <div
        className="border border-border rounded p-4 h-40 overflow-y-auto text-xs text-muted-foreground mb-6"
        role="region"
        aria-label="Policy disclaimer"
        tabIndex={0}
      >
        {DISCLAIMER}
      </div>

      <NextButton
        onClick={onNext}
        label="Submit Application"
        disabled={!allChecked}
      />
    </div>
  );
}

/* ── Page ──────────────────────────────────────────────────── */

export default function StepPage({
  params,
}: {
  params: Promise<{ n: string }>;
}) {
  const { n } = use(params);
  const stepNum = parseInt(n, 10);
  const router = useRouter();

  const [progressPercent, setProgressPercent] = useState(
    () => STEP_INITIAL_PERCENT[stepNum] ?? 0
  );

  const handleProgressChange = useCallback((percent: number) => {
    setProgressPercent(percent);
  }, []);

  useEffect(() => {
    sessionStorage.setItem("as-application-started", "true");
  }, []);

  if (isNaN(stepNum) || stepNum < 1 || stepNum > 4) {
    return <p className="text-sm text-muted-foreground">Invalid step.</p>;
  }

  const step = STEPS[stepNum - 1];

  // Animate bar to 100% before navigating so the transition is visible
  const handleNext = async () => {
    setProgressPercent(100);
    await new Promise((r) => setTimeout(r, 480));
    if (stepNum < 4) {
      router.push(`/application/step/${stepNum + 1}`);
    } else {
      router.push("/application/submitted");
    }
  };

  return (
    <div>
      {/* Multi-step progress indicator */}
      <StepProgressIndicator stepNum={stepNum} progressPercent={progressPercent} />

      {/* Two-column layout */}
      <div className="flex gap-8">
        {/* Step nav sidebar */}
        <nav
          className="hidden md:block w-[160px] flex-shrink-0"
          aria-label="Application steps"
        >
          {STEPS.map((s, i) => {
            const num = i + 1;
            const done = num < stepNum;
            const active = num === stepNum;
            return (
              <div key={s.label} className="mb-5">
                <p
                  className={`text-sm font-semibold leading-snug ${
                    active
                      ? "text-primary"
                      : done
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {s.label}
                </p>
                {done && (
                  <p className="text-xs text-muted-foreground mt-0.5">Completed</p>
                )}
                {active && (
                  <p className="text-xs text-muted-foreground mt-0.5">In Progress</p>
                )}
              </div>
            );
          })}
        </nav>

        {/* Form */}
        <div className="flex-1">
          {stepNum === 1 && (
            <Step1Form onNext={handleNext} onProgressChange={handleProgressChange} />
          )}
          {stepNum === 2 && (
            <Step2Form onNext={handleNext} onProgressChange={handleProgressChange} />
          )}
          {stepNum === 3 && (
            <Step3Form onNext={handleNext} onProgressChange={handleProgressChange} />
          )}
          {stepNum === 4 && (
            <Step4Form onNext={handleNext} onProgressChange={handleProgressChange} />
          )}
        </div>
      </div>

      {/* Back link */}
      <div className="mt-8">
        <Link
          href={
            stepNum === 1 ? "/application" : `/application/step/${stepNum - 1}`
          }
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          ← Back
        </Link>
      </div>
    </div>
  );
}
