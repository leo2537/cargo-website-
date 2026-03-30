"use client";
import { useState } from "react";

const inputClass =
  "w-full border border-[#e2e2e2] bg-white px-4 py-3.5 text-[16px] font-[inherit] focus:border-[#1d1d1d] focus:outline-none transition-colors";

function FormGroup({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-[0.1em] text-[#999999] mb-2">
        {label}
        {required ? " *" : ""}
      </label>
      {children}
    </div>
  );
}

export default function ContactForm() {
  const [budget, setBudget] = useState("");
  const [priorities, setPriorities] = useState<string[]>([]);

  const togglePriority = (p: string) =>
    setPriorities(prev =>
      prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]
    );

  return (
    <form onSubmit={e => e.preventDefault()} className="space-y-8 max-w-[900px]">
      <FormGroup label="Full Name" required>
        <input type="text" required className={inputClass} placeholder="Your full name" />
      </FormGroup>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <FormGroup label="Decision-maker 1 — Name">
          <input type="text" className={inputClass} />
        </FormGroup>
        <FormGroup label="Decision-maker 1 — Title">
          <input type="text" className={inputClass} />
        </FormGroup>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <FormGroup label="Decision-maker 2 — Name">
          <input type="text" className={inputClass} />
        </FormGroup>
        <FormGroup label="Decision-maker 2 — Title">
          <input type="text" className={inputClass} />
        </FormGroup>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <FormGroup label="Email" required>
          <input type="email" required className={inputClass} />
        </FormGroup>
        <FormGroup label="Phone" required>
          <input type="tel" required className={inputClass} />
        </FormGroup>
      </div>

      <FormGroup label="Project Address">
        <input type="text" className={inputClass} />
      </FormGroup>

      <FormGroup label="Project Description">
        <textarea rows={4} className={`${inputClass} resize-y min-h-[120px]`} />
      </FormGroup>

      <FormGroup label="Project Scope">
        <textarea rows={3} className={`${inputClass} resize-y`} />
      </FormGroup>

      <FormGroup label="Budget Range">
        <div className="flex flex-wrap gap-6 mt-2">
          {["Less than $1M", "$1–3 million", "$3–5 million", "$5 million and more"].map(
            b => (
              <label
                key={b}
                className="flex items-center gap-2 text-[15px] text-[#1d1d1d] cursor-pointer"
              >
                <input
                  type="radio"
                  name="budget"
                  checked={budget === b}
                  onChange={() => setBudget(b)}
                  className="w-4 h-4 accent-[#1d1d1d]"
                />
                {b}
              </label>
            )
          )}
        </div>
      </FormGroup>

      <FormGroup label="Project Priorities">
        <div className="flex flex-wrap gap-6 mt-2">
          {["Design Quality", "Restricted Costs", "Quick Delivery"].map(p => (
            <label
              key={p}
              className="flex items-center gap-2 text-[15px] text-[#1d1d1d] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={priorities.includes(p)}
                onChange={() => togglePriority(p)}
                className="w-4 h-4 accent-[#1d1d1d]"
              />
              {p}
            </label>
          ))}
        </div>
      </FormGroup>

      <FormGroup label="Site Flexibility">
        <div className="flex flex-wrap gap-6 mt-2">
          {["Yes", "No", "Not applicable"].map(v => (
            <label
              key={v}
              className="flex items-center gap-2 text-[15px] text-[#1d1d1d] cursor-pointer"
            >
              <input
                type="radio"
                name="site_flex"
                className="w-4 h-4 accent-[#1d1d1d]"
              />
              {v}
            </label>
          ))}
        </div>
      </FormGroup>

      <FormGroup label="Have you selected a builder?">
        <div className="flex flex-wrap gap-6 mt-2">
          {["Yes", "No", "In progress"].map(v => (
            <label
              key={v}
              className="flex items-center gap-2 text-[15px] text-[#1d1d1d] cursor-pointer"
            >
              <input
                type="radio"
                name="builder"
                className="w-4 h-4 accent-[#1d1d1d]"
              />
              {v}
            </label>
          ))}
        </div>
      </FormGroup>

      <FormGroup label="Have you worked with an architect before?">
        <div className="flex flex-wrap gap-6 mt-2">
          {["Yes", "No"].map(v => (
            <label
              key={v}
              className="flex items-center gap-2 text-[15px] text-[#1d1d1d] cursor-pointer"
            >
              <input
                type="radio"
                name="arch_exp"
                className="w-4 h-4 accent-[#1d1d1d]"
              />
              {v}
            </label>
          ))}
        </div>
      </FormGroup>

      <div className="border-t border-[#e2e2e2] pt-10">
        <button
          type="submit"
          className="bg-[#1d1d1d] text-white px-12 py-4 text-[13px] uppercase tracking-[0.1em] hover:bg-[#333] transition-colors cursor-pointer border-none"
        >
          Submit Project
        </button>
      </div>
    </form>
  );
}
