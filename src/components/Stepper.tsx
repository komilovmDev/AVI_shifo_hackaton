import React from "react";

type StepperProps = {
  steps: string[];
  currentStep: number;
  onStepClick: (index: number) => void;
};

const Stepper = ({ steps, currentStep, onStepClick }: StepperProps) => {
  return (
    <div className="glass-panel rounded-3xl p-6 shadow-xl">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">
          Diagnostika jarayoni
        </p>
        <span className="h-1.5 w-1.5 rounded-full bg-medical-green animate-pulse"></span>
      </div>
      <ul className="space-y-3">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          
          // Color coding for different categories
          let dotColor = "bg-slate-300";
          if (index === 0) dotColor = "bg-blue-400"; // Basic Info
          else if (index >= 1 && index <= 7) dotColor = "bg-teal-400"; // Systems
          else if (index === 8) dotColor = "bg-purple-400"; // Images
          else if (index === 9) dotColor = "bg-rose-400"; // Recommendation

          return (
            <li key={step}>
              <button
                type="button"
                onClick={() => onStepClick(index)}
                className={`group flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-left text-sm transition-all duration-300 ${
                  isActive
                    ? "bg-white/60 shadow-sm text-text-primary scale-[1.02]"
                    : "text-text-muted hover:bg-white/30 hover:text-text-primary"
                }`}
              >
                <div className="relative">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl border-2 text-[11px] font-bold transition-all duration-300 ${
                      isCompleted
                        ? "border-ios-blue bg-ios-blue text-white"
                        : isActive
                          ? "border-ios-blue text-ios-blue"
                          : "border-white/80 bg-white/40 text-text-muted group-hover:border-ios-blue/30"
                    }`}
                  >
                    {isCompleted ? "✓" : index + 1}
                  </span>
                  {isActive && (
                    <span className={`absolute -left-1 -top-1 flex h-3 w-3 ${dotColor} rounded-full border-2 border-white shadow-sm`}></span>
                  )}
                </div>
                <span className={`flex-1 font-medium leading-tight ${isActive ? "opacity-100" : "opacity-80 group-hover:opacity-100"}`}>
                  {step}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Stepper;
