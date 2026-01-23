import React, { useState } from "react";

type AccordionProps = {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
};

const Accordion = ({ title, defaultOpen = false, children }: AccordionProps) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-2xl border border-white/40 bg-white/40 p-4 shadow-sm backdrop-blur">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-text-primary"
      >
        <span>{title}</span>
        <span className="text-xs text-text-muted">
          {open ? "Yopish" : "Ko'rsatish"}
        </span>
      </button>
      {open ? <div className="mt-4 space-y-4">{children}</div> : null}
    </div>
  );
};

export default Accordion;
