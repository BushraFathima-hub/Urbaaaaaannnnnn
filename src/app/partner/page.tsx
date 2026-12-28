"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import { CATEGORIES, CITIES } from "@/data/catalog";

export default function PartnerPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState<string>(CITIES[0].city);
  const [skill, setSkill] = useState<string>(CATEGORIES[0].name);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#faf8f4] pb-20">
      <div className="border-b border-[#e6e2da] bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            For Professionals
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-zinc-950">
            Register as an Urban Company specialist.
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-zinc-600">
            Earn predictable weekly payouts with flexible hours, free training,
            standardized equipment kits, and insurance coverage on every job.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 grid gap-8 md:grid-cols-12 items-start">
        <div className="md:col-span-6 space-y-4">
          {[
            {
              title: "Transparent payouts",
              desc: "Direct bank transfers every week with zero surprise deductions.",
            },
            {
              title: "Skill certification & kits",
              desc: "Structured onboarding at UC training hubs with tool and hygiene kits.",
            },
            {
              title: "Flexible schedule",
              desc: "Choose your working hours and preferred neighborhoods.",
            },
          ].map((perk) => (
            <div
              key={perk.title}
              className="rounded-2xl border border-[#e6e2da] bg-white p-5 flex items-start gap-3"
            >
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-semibold text-zinc-950">{perk.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  {perk.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="md:col-span-6 rounded-2xl border border-[#e6e2da] bg-white p-6">
          {submitted ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
              <h2 className="font-serif text-2xl text-zinc-950">
                Application received
              </h2>
              <p className="text-xs text-zinc-600">
                Thanks, {name}. Our {city} onboarding coordinator will contact{" "}
                {phone} within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setPhone("");
                }}
                className="rounded-xl border border-[#e6e2da] px-4 py-2 text-xs font-semibold text-zinc-800 hover:border-zinc-900"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl text-zinc-950">
                Quick onboarding form
              </h2>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-700">
                  Full name
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#e6e2da] px-3.5 py-2.5 text-sm outline-none focus:border-zinc-950"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-700">
                  Mobile number
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-xl border border-[#e6e2da] px-3.5 py-2.5 text-sm outline-none focus:border-zinc-950"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-700">City</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-[#e6e2da] bg-white px-3 py-2.5 text-xs font-medium outline-none focus:border-zinc-950"
                  >
                    {CITIES.map((c) => (
                      <option key={c.city} value={c.city}>
                        {c.city}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-700">
                    Primary trade
                  </label>
                  <select
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                    className="w-full rounded-xl border border-[#e6e2da] bg-white px-3 py-2.5 text-xs font-medium outline-none focus:border-zinc-950"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-zinc-950 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition-colors"
              >
                Request Callback
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
