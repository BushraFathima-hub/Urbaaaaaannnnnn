"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, UserCheck, Wrench, X } from "lucide-react";
import { CATEGORIES, PROS, SERVICES } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { formatINR } from "@/lib/utils";

export function CommandPalette() {
  const router = useRouter();
  const { commandOpen, setCommandOpen, setBookingModalService } = useBooking();
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    try { setRecent(JSON.parse(localStorage.getItem("uc-recent-searches") || "[]").slice(0, 4)); } catch { setRecent([]); }
  }, []);
  const rememberSearch = (value: string) => {
    const next = [value.trim(), ...recent.filter((item) => item.toLowerCase() !== value.trim().toLowerCase())].slice(0, 4);
    setRecent(next);
    try { localStorage.setItem("uc-recent-searches", JSON.stringify(next)); } catch {}
  };

  const q = query.trim().toLowerCase();

  const matchedServices = useMemo(() => {
    if (!q) return SERVICES.slice(0, 5);
    return SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.categoryName.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [q]);

  const matchedCategories = useMemo(() => {
    if (!q) return CATEGORIES.slice(0, 3);
    return CATEGORIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.shortDesc.toLowerCase().includes(q)
    );
  }, [q]);

  const matchedPros = useMemo(() => {
    if (!q) return PROS.slice(0, 2);
    return PROS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.specialties.some((sp) => sp.toLowerCase().includes(q))
    );
  }, [q]);

  if (!commandOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
      <div
        className="fixed inset-0 bg-zinc-950/40 backdrop-blur-xs"
        onClick={() => setCommandOpen(false)}
      />
      <div className="relative w-full max-w-xl bg-white border border-zinc-200 rounded-xl shadow-2xl overflow-hidden">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-200">
          <Search className="w-4 h-4 text-zinc-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AC foam-jet, electrician, bathroom clean, Rajesh Nair..."
            className="flex-1 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            className="p-1 rounded hover:bg-zinc-100 text-zinc-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-zinc-100">
          {!q && <div className="flex flex-wrap gap-2 p-3">
            <span className="w-full px-1 text-[10px] font-mono uppercase tracking-wider text-zinc-400">Popular services</span>
            {[...SERVICES].sort((a,b) => Number(Boolean(b.bestseller))-Number(Boolean(a.bestseller)) || b.rating-a.rating).slice(0,4).map((s) => <button key={s.id} type="button" onClick={() => setQuery(s.title)} className="rounded-full border border-zinc-200 px-3 py-2 text-xs text-zinc-700 hover:border-zinc-500">{s.title}</button>)}
            {recent.length > 0 && <><span className="w-full px-1 pt-1 text-[10px] font-mono uppercase tracking-wider text-zinc-400">Recent searches</span>{recent.map((item) => <button key={item} type="button" onClick={() => setQuery(item)} className="rounded-full bg-zinc-100 px-3 py-2 text-xs text-zinc-700">{item}</button>)}</>}
          </div>}
          {/* Services */}
          <div className="p-2">
            <div className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              Services ({matchedServices.length})
            </div>
            {matchedServices.length === 0 ? (
              <div className="px-2.5 py-3 text-xs text-zinc-500">No matching services found.</div>
            ) : (
              matchedServices.map((srv) => (
                <div
                  key={srv.id}
                  className="flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg hover:bg-zinc-50 group"
                >
                  <button
                    type="button"
                    onClick={() => {
                      rememberSearch(srv.title);
                      setCommandOpen(false);
                      router.push(`/services/${srv.slug}`);
                    }}
                    className="flex-1 text-left flex items-center gap-3 min-w-0"
                  >
                    <Wrench className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-zinc-950 truncate flex items-center gap-1.5">
                        <span className="truncate">{srv.title}</span>
                        {srv.isNew && (
                          <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white font-mono text-[9px] font-semibold tracking-wider shrink-0">
                            NEW
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-zinc-500 truncate">
                        {srv.categoryName} · {srv.etaLabel}
                      </div>
                    </div>
                  </button>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-xs tabular-nums font-semibold text-zinc-900">
                      {formatINR(srv.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        rememberSearch(srv.title);
                        setCommandOpen(false);
                        setBookingModalService(srv);
                      }}
                      className="px-2.5 py-1 rounded-md bg-zinc-950 hover:bg-blue-600 text-white text-[11px] font-medium transition-colors"
                    >
                      Quick Book
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Categories */}
          {matchedCategories.length > 0 && (
            <div className="p-2">
              <div className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Categories
              </div>
              {matchedCategories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => {
                    setCommandOpen(false);
                    router.push(`/services?category=${cat.slug}`);
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-zinc-50 text-left"
                >
                  <div>
                    <span className="font-mono text-[10px] text-zinc-400 mr-2">{cat.code}</span>
                    <span className="text-xs font-medium text-zinc-900">{cat.name}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                </button>
              ))}
            </div>
          )}

          {/* Pros */}
          {matchedPros.length > 0 && (
            <div className="p-2">
              <div className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Verified Specialists
              </div>
              {matchedPros.map((pro) => (
                <button
                  key={pro.id}
                  type="button"
                  onClick={() => {
                    setCommandOpen(false);
                    router.push(`/pros/${pro.id}`);
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-zinc-50 text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <div>
                      <div className="text-xs font-medium text-zinc-950">
                        {pro.name}{" "}
                        <span className="font-mono text-[11px] text-zinc-400">
                          {pro.badgeId}
                        </span>
                      </div>
                      <div className="text-[11px] text-zinc-500">{pro.role}</div>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-zinc-700">{pro.rating} ★</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer Hint */}
        <div className="px-4 py-2 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
          <span>Click any item to inspect or quick-book</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
