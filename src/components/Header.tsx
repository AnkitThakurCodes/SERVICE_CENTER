"use client";

import React, { useState } from "react";
import { Cpu, ChevronDown, PlusCircle, Check } from "lucide-react";
import { DEMO_PERSONAS, DemoPersona } from "@/data/demoPersonas";

interface HeaderProps {
  activeProfileName?: string;
  onSelectPersona: (persona: DemoPersona) => void;
  onResetToBlank?: () => void;
  onOpenArchitecture: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeProfileName,
  onSelectPersona,
  onResetToBlank,
  onOpenArchitecture,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="h-1 bg-gradient-to-r from-emerald-700 via-teal-500 to-amber-400" />

      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-lg font-black text-white shadow-md shadow-slate-900/15">
            P<span className="text-emerald-400">.</span>
          </div>

          <div className="min-w-0">
            <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-800">
              Citizen services • India
            </div>
            <h1 className="font-sans text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              People Services
            </h1>
            <p className="mt-0.5 text-xs font-medium text-slate-600 sm:text-sm">
              Scholarships, benefits &amp; support — all in one place
            </p>
            <p className="mt-1.5 text-[10px] font-semibold tracking-wide text-slate-500">
              Built by <span className="text-slate-700">ANKIT · HIYA · SOHAM · MANISH</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/70 px-3 py-2 lg:flex">
            <span className="text-base" aria-hidden="true">🇮🇳</span>
            <div>
              <div className="text-[9px] font-extrabold uppercase tracking-wider text-emerald-900">
                Clear, guided access
              </div>
              <div className="text-[10px] text-slate-600">
                Eligibility • Documents • Services
              </div>
            </div>
          </div>

          <button
            onClick={onOpenArchitecture}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900"
          >
            <Cpu className="size-4 text-emerald-700" />
            <span className="hidden sm:inline">Technology</span>
            <span className="sm:hidden">Tech</span>
          </button>

          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:border-emerald-300 hover:bg-slate-50"
            >
              <div className="flex size-7 items-center justify-center rounded-lg bg-slate-900 text-[11px] font-black text-white">
                {activeProfileName ? activeProfileName.charAt(0) : "U"}
              </div>
              <div className="hidden text-left sm:block">
                <p className="max-w-40 truncate text-[11px] font-bold leading-tight text-slate-900">
                  {activeProfileName || "Select profile"}
                </p>
                <p className="text-[9px] leading-tight text-slate-500">Citizen profile</p>
              </div>
              <ChevronDown className={`size-3.5 text-slate-500 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 z-50 mt-2 w-[min(20rem,calc(100vw-2rem))] space-y-1.5 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl shadow-slate-900/10">
                <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-900">
                  Choose a citizen profile
                </div>

                <div className="max-h-64 space-y-1 overflow-y-auto pr-1">
                  {DEMO_PERSONAS.map((p) => {
                    const isSelected = activeProfileName === p.profile.name;
                    return (
                      <button
                        key={p.id}
                        onClick={() => {
                          onSelectPersona(p);
                          setDropdownOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                          isSelected
                            ? "border-emerald-800 bg-emerald-800 text-white shadow-sm"
                            : "border-slate-100 bg-white text-slate-700 hover:border-emerald-200 hover:bg-emerald-50"
                        }`}
                      >
                        <div className="truncate pr-2">
                          <p className={`truncate font-bold ${isSelected ? "text-white" : "text-slate-900"}`}>
                            {p.name}
                          </p>
                          <p className={`text-[10px] ${isSelected ? "text-emerald-100" : "text-slate-500"}`}>
                            <span className="font-semibold">{p.state}</span>
                            {" "}• {p.categoryTag}
                          </p>
                        </div>
                        {isSelected && <Check className="size-4 shrink-0 text-white" />}
                      </button>
                    );
                  })}
                </div>

                {onResetToBlank && (
                  <div className="border-t border-slate-100 pt-1.5">
                    <button
                      onClick={() => {
                        onResetToBlank();
                        setDropdownOpen(false);
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold text-emerald-900 transition-colors hover:bg-emerald-50"
                    >
                      <PlusCircle className="size-4 text-emerald-700" />
                      <span>Register new / blank citizen</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
