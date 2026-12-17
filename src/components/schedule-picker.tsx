"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Clock, X } from "lucide-react";
import { formatFriendlyDate, getTodayISO, useBooking } from "@/context/booking-context";
import { cn } from "@/lib/utils";

const QUICK_TIMES = [
  "8:00 AM",
  "9:30 AM",
  "11:00 AM",
  "1:00 PM",
  "3:00 PM",
  "4:30 PM",
  "6:00 PM",
  "7:30 PM",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const CUSTOM_HOURS = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
const CUSTOM_MINUTES = [0, 15, 30, 45];

function toLocalISO(dt: Date): string {
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

function parseISOYearMonth(iso: string): { year: number; month: number } {
  if (iso) {
    const parts = iso.split("-").map(Number);
    if (parts.length >= 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
      return { year: parts[0], month: parts[1] - 1 };
    }
  }
  return { year: 2026, month: 0 };
}

function formatHourMinuteTo12(hour24: number, minute: number): string {
  const period = hour24 >= 12 ? "PM" : "AM";
  const h12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${h12}:${String(minute).padStart(2, "0")} ${period}`;
}

function format24To12(time24: string): string {
  const [hStr, mStr] = time24.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  return formatHourMinuteTo12(h, m);
}

function format12To24(time12: string): string {
  const match = time12.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return "16:30";
  let h = Number(match[1]);
  const m = Number(match[2]);
  const period = match[3].toUpperCase();
  if (period === "PM" && h < 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function SchedulePicker({
  compact = false,
  dark = false,
  controlledDateISO,
  controlledTime,
  onControlledChange,
}: {
  compact?: boolean;
  dark?: boolean;
  controlledDateISO?: string;
  controlledTime?: string;
  onControlledChange?: (iso: string, friendlyDay: string, time: string) => void;
}) {
  const {
    selectedDateISO: ctxDateISO,
    setSelectedDateISO: setCtxDateISO,
    selectedDay: ctxDay,
    selectedSlot: ctxSlot,
    setSelectedSlot: setCtxSlot,
    showToast,
  } = useBooking();

  const [todayISO, setTodayISO] = useState<string>("");
  const activeDateISO = controlledDateISO ?? ctxDateISO;
  const activeDay = controlledDateISO ? formatFriendlyDate(controlledDateISO) : ctxDay;
  const activeSlot = controlledTime ?? ctxSlot;

  const [calendarOpen, setCalendarOpen] = useState(false);
  const [customTimeOpen, setCustomTimeOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>(() =>
    parseISOYearMonth(activeDateISO)
  );

  useEffect(() => {
    const localToday = getTodayISO();
    setTodayISO(localToday);
    setViewMonth(parseISOYearMonth(activeDateISO || localToday));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const upcomingDays = useMemo(() => {
    if (!todayISO) {
      return [
        { iso: "", top: "Today", bottom: "—" },
        { iso: "", top: "Tmrw", bottom: "—" },
        { iso: "", top: "Day 3", bottom: "—" },
        { iso: "", top: "Day 4", bottom: "—" },
      ];
    }
    const list: { iso: string; top: string; bottom: string }[] = [];
    const base = new Date(`${todayISO}T00:00:00`);
    for (let i = 0; i < 4; i++) {
      const dt = new Date(base);
      dt.setDate(base.getDate() + i);
      const iso = toLocalISO(dt);
      const top =
        i === 0
          ? "Today"
          : i === 1
            ? "Tmrw"
            : dt.toLocaleDateString("en-IN", { weekday: "short" });
      const bottom = dt.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
      list.push({ iso, top, bottom });
    }
    return list;
  }, [todayISO]);

  const isCustomDateSelected = Boolean(
    todayISO && activeDateISO && !upcomingDays.some((d) => d.iso === activeDateISO)
  );

  const applyDate = (iso: string, announce = false) => {
    const friendly = formatFriendlyDate(iso);
    if (onControlledChange) {
      onControlledChange(iso, friendly, activeSlot);
    } else {
      setCtxDateISO(iso);
    }
    setCalendarOpen(false);
    if (announce) {
      showToast(`Date set to ${friendly}`);
    }
  };

  const applyTime = (time: string, announce = false) => {
    if (onControlledChange) {
      onControlledChange(activeDateISO, activeDay, time);
    } else {
      setCtxSlot(time);
    }
    if (announce) {
      showToast(`Time set to ${time}`);
    }
  };

  const toggleCalendar = () => {
    if (!calendarOpen) {
      setViewMonth(parseISOYearMonth(activeDateISO));
    }
    setCalendarOpen((v) => !v);
  };

  const currentMonthStart = useMemo(() => {
    return parseISOYearMonth(todayISO);
  }, [todayISO]);

  const canGoPrevMonth =
    viewMonth.year > currentMonthStart.year ||
    (viewMonth.year === currentMonthStart.year && viewMonth.month > currentMonthStart.month);

  const shiftMonth = (delta: number) => {
    setViewMonth((prev) => {
      const nextDate = new Date(prev.year, prev.month + delta, 1);
      const nextYear = nextDate.getFullYear();
      const nextMonth = nextDate.getMonth();
      if (
        nextYear < currentMonthStart.year ||
        (nextYear === currentMonthStart.year && nextMonth < currentMonthStart.month)
      ) {
        return currentMonthStart;
      }
      return { year: nextYear, month: nextMonth };
    });
  };

  const monthTitle = useMemo(() => {
    const dt = new Date(viewMonth.year, viewMonth.month, 1);
    return dt.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  }, [viewMonth]);

  const calendarCells = useMemo(() => {
    const firstOfMonth = new Date(viewMonth.year, viewMonth.month, 1);
    const firstWeekday = firstOfMonth.getDay();
    const daysInMonth = new Date(viewMonth.year, viewMonth.month + 1, 0).getDate();
    const cells: ({ day: number; iso: string; disabled: boolean } | null)[] = [];
    for (let i = 0; i < firstWeekday; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(viewMonth.year, viewMonth.month, d);
      const iso = toLocalISO(dt);
      cells.push({ day: d, iso, disabled: iso < todayISO });
    }
    return cells;
  }, [viewMonth, todayISO]);

  const parsed24 = format12To24(activeSlot);
  const [selectedHour24, selectedMin24] = parsed24.split(":").map(Number);

  return (
    <div className="space-y-3.5">
      {/* Date Strip + Interactive Calendar Trigger */}
      <div className="space-y-2">
        <div
          className={cn(
            "flex items-center justify-between text-xs font-medium",
            dark ? "text-zinc-300" : "text-zinc-700"
          )}
        >
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-blue-600" strokeWidth={1.5} />
            Date:{" "}
            <strong className={dark ? "text-white" : "text-zinc-950"}>{activeDay}</strong>
          </span>
          <button
            type="button"
            onClick={toggleCalendar}
            aria-expanded={calendarOpen}
            className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
          >
            {calendarOpen ? "Close calendar" : "Pick any date"}
          </button>
        </div>

        <div className={cn("grid gap-1.5", compact ? "grid-cols-2 sm:grid-cols-5" : "grid-cols-2 sm:grid-cols-5")}>
          {upcomingDays.map((d, idx) => {
            const active = d.iso ? activeDateISO === d.iso : idx === 0;
            return (
              <button
                key={d.iso || `placeholder-${idx}`}
                type="button"
                disabled={!d.iso}
                onClick={() => d.iso && applyDate(d.iso)}
                className={cn(
                  "px-2 py-2 rounded-lg border text-center transition-colors text-xs",
                  active
                    ? "border-blue-600 bg-blue-600 text-white"
                    : dark
                      ? "border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-600"
                      : "border-[#e6e2da] bg-[#faf8f4] text-zinc-800 hover:bg-white"
                )}
              >
                <div className="text-[10px] opacity-80">{d.top}</div>
                <div className="font-semibold leading-tight mt-0.5">{d.bottom}</div>
              </button>
            );
          })}

          <button
            type="button"
            onClick={toggleCalendar}
            aria-expanded={calendarOpen}
            className={cn(
              "col-span-2 sm:col-span-1 px-2.5 py-2 rounded-lg border flex flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-colors",
              isCustomDateSelected || calendarOpen
                ? "border-blue-600 bg-blue-600 text-white"
                : dark
                  ? "border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-zinc-500"
                  : "border-[#e6e2da] bg-white text-zinc-700 hover:border-zinc-900"
            )}
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
            <span className="leading-tight whitespace-nowrap">
              {isCustomDateSelected ? activeDay : "Calendar"}
            </span>
          </button>
        </div>

        {/* Interactive Month Calendar Popover Panel */}
        {calendarOpen && (
          <div
            role="region"
            aria-label="Choose calendar date"
            className={cn(
              "rounded-xl border p-3.5 space-y-3",
              dark
                ? "border-zinc-700 bg-zinc-900 text-zinc-100"
                : "border-[#e6e2da] bg-white text-zinc-950 shadow-sm"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-semibold tracking-tight">{monthTitle}</div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => shiftMonth(-1)}
                  disabled={!canGoPrevMonth}
                  aria-label="Previous month"
                  className={cn(
                    "p-1.5 rounded-lg border transition-colors",
                    dark
                      ? "border-zinc-700 hover:bg-zinc-800 disabled:opacity-30"
                      : "border-[#e6e2da] hover:bg-[#faf8f4] disabled:opacity-35 disabled:cursor-not-allowed"
                  )}
                >
                  <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => shiftMonth(1)}
                  aria-label="Next month"
                  className={cn(
                    "p-1.5 rounded-lg border transition-colors",
                    dark
                      ? "border-zinc-700 hover:bg-zinc-800"
                      : "border-[#e6e2da] hover:bg-[#faf8f4]"
                  )}
                >
                  <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarOpen(false)}
                  aria-label="Close calendar"
                  className={cn(
                    "p-1.5 rounded-lg border transition-colors ml-1",
                    dark
                      ? "border-zinc-700 hover:bg-zinc-800 text-zinc-300"
                      : "border-[#e6e2da] hover:bg-[#faf8f4] text-zinc-600"
                  )}
                >
                  <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              {WEEKDAYS.map((wd) => (
                <div key={wd} className="py-1">
                  {wd}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {calendarCells.map((cell, idx) => {
                if (!cell) {
                  return <div key={`empty-${idx}`} className="h-8" />;
                }
                const selected = cell.iso === activeDateISO;
                const isToday = cell.iso === todayISO;
                return (
                  <button
                    key={cell.iso}
                    type="button"
                    disabled={cell.disabled}
                    onClick={() => applyDate(cell.iso, true)}
                    aria-label={cell.iso}
                    aria-pressed={selected}
                    className={cn(
                      "h-8 rounded-lg text-xs font-medium tabular-nums flex items-center justify-center transition-colors",
                      cell.disabled
                        ? "text-zinc-300 cursor-not-allowed"
                        : selected
                          ? "bg-blue-600 text-white font-semibold"
                          : isToday
                            ? dark
                              ? "border border-blue-400 text-blue-300 hover:bg-zinc-800"
                              : "border border-blue-500 bg-blue-50 text-blue-700 hover:bg-blue-100"
                            : dark
                              ? "text-zinc-200 hover:bg-zinc-800"
                              : "text-zinc-800 hover:bg-[#faf8f4]"
                    )}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[#e6e2da] flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => applyDate(todayISO, true)}
                className="text-blue-600 font-semibold hover:underline"
              >
                Jump to Today
              </button>
              <span className="text-zinc-500">Selected: {activeDay}</span>
            </div>
          </div>
        )}
      </div>

      {/* Time Grid + Working Custom Time Picker */}
      <div className="space-y-2">
        <div
          className={cn(
            "flex items-center justify-between text-xs font-medium",
            dark ? "text-zinc-300" : "text-zinc-700"
          )}
        >
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-600" strokeWidth={1.5} />
            Time:{" "}
            <strong className={dark ? "text-white" : "text-zinc-950"}>{activeSlot}</strong>
          </span>
          <button
            type="button"
            onClick={() => setCustomTimeOpen((v) => !v)}
            className="text-xs font-semibold text-blue-600 hover:underline"
          >
            {customTimeOpen ? "Hide custom time" : "Custom time"}
          </button>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
          {QUICK_TIMES.map((time) => {
            const active = activeSlot === time;
            return (
              <button
                key={time}
                type="button"
                onClick={() => applyTime(time)}
                className={cn(
                  "px-2 py-2.5 sm:py-2 rounded-lg border text-xs font-semibold tabular-nums transition-colors",
                  active
                    ? "border-blue-600 bg-blue-600 text-white"
                    : dark
                      ? "border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-600"
                      : "border-[#e6e2da] bg-[#faf8f4] text-zinc-800 hover:bg-white"
                )}
              >
                {time}
              </button>
            );
          })}
        </div>

        {customTimeOpen && (
          <div
            className={cn(
              "p-3 rounded-xl border space-y-2.5",
              dark ? "border-zinc-800 bg-zinc-900" : "border-[#e6e2da] bg-[#faf8f4]"
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={cn("text-xs font-medium", dark ? "text-zinc-300" : "text-zinc-700")}>
                Exact arrival time:
              </span>
              <div className="flex items-center gap-1.5">
                <select
                  aria-label="Select arrival hour"
                  value={Number.isNaN(selectedHour24) ? 16 : selectedHour24}
                  onChange={(e) => {
                    const hr = Number(e.target.value);
                    const min = Number.isNaN(selectedMin24) ? 0 : selectedMin24;
                    applyTime(formatHourMinuteTo12(hr, min), true);
                  }}
                  className={cn(
                    "px-2 py-1.5 rounded-lg border text-xs font-medium outline-none",
                    dark
                      ? "bg-zinc-950 border-zinc-700 text-white"
                      : "bg-white border-[#e6e2da] text-zinc-950"
                  )}
                >
                  {CUSTOM_HOURS.map((hr) => {
                    const label =
                      hr === 12 ? "12 PM" : hr > 12 ? `${hr - 12} PM` : `${hr} AM`;
                    return (
                      <option key={hr} value={hr}>
                        {label}
                      </option>
                    );
                  })}
                </select>
                <span className="text-xs text-zinc-400">:</span>
                <select
                  aria-label="Select arrival minute"
                  value={CUSTOM_MINUTES.includes(selectedMin24) ? selectedMin24 : 0}
                  onChange={(e) => {
                    const hr = Number.isNaN(selectedHour24) ? 16 : selectedHour24;
                    const min = Number(e.target.value);
                    applyTime(formatHourMinuteTo12(hr, min), true);
                  }}
                  className={cn(
                    "px-2 py-1.5 rounded-lg border text-xs font-medium outline-none",
                    dark
                      ? "bg-zinc-950 border-zinc-700 text-white"
                      : "bg-white border-[#e6e2da] text-zinc-950"
                  )}
                >
                  {CUSTOM_MINUTES.map((m) => (
                    <option key={m} value={m}>
                      {String(m).padStart(2, "0")}
                    </option>
                  ))}
                </select>
                <input
                  type="time"
                  aria-label="Exact arrival time input"
                  value={parsed24}
                  onChange={(e) => {
                    if (e.target.value) {
                      applyTime(format24To12(e.target.value), true);
                    }
                  }}
                  className={cn(
                    "hidden sm:block px-2 py-1.5 rounded-lg border text-xs font-medium outline-none",
                    dark
                      ? "bg-zinc-950 border-zinc-700 text-white"
                      : "bg-white border-[#e6e2da] text-zinc-950"
                  )}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
