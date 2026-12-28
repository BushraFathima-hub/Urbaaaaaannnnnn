"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { useBooking } from "@/context/booking-context";

export function SmoothScrollProvider() {
  const pathname = usePathname();
  const { cartDrawerOpen, commandOpen, bookingModalService } = useBooking();
  const lenisRef = useRef<Lenis | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      autoRaf: true,
      anchors: { offset: -72 },
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });

    lenisRef.current = lenis;
    document.documentElement.classList.add("lenis", "lenis-smooth");

    const unsubscribe = lenis.on("scroll", ({ progress }) => {
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }
    });

    return () => {
      unsubscribe();
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("lenis", "lenis-smooth");
    };
  }, []);

  // Pause background smooth scroll when a modal or drawer is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (cartDrawerOpen || commandOpen || Boolean(bookingModalService)) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [cartDrawerOpen, commandOpen, bookingModalService]);

  // Reset scroll position to top on route navigation (or smooth-scroll to hash target)
  useEffect(() => {
    const hash = window.location.hash;
    const lenis = lenisRef.current;

    if (hash && hash.length > 1) {
      const targetId = decodeURIComponent(hash.slice(1));
      const raf = requestAnimationFrame(() => {
        const target = document.getElementById(targetId);
        if (target && lenis) {
          lenis.start();
          lenis.resize();
          lenis.scrollTo(target, { offset: -72, force: true });
        } else if (target) {
          target.scrollIntoView({ behavior: "auto" });
        }
      });
      return () => cancelAnimationFrame(raf);
    }

    if (lenis) {
      lenis.start();
      lenis.scrollTo(0, { immediate: true, force: true });
      requestAnimationFrame(() => {
        lenis.resize();
      });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });

    if (progressRef.current) {
      progressRef.current.style.transform = "scaleX(0)";
    }
  }, [pathname]);

  // Smooth scroll-triggered reveal for below-the-fold sections across all routes
  useEffect(() => {
    if (pathname === "/marketplace") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main section, main #categories-stage"
      )
    );

    const pending: HTMLElement[] = [];
    const viewportCutoff = window.innerHeight * 0.95;

    for (const el of sections) {
      if (el.id === "hero-stage") continue;
      const rect = el.getBoundingClientRect();
      if (rect.top > viewportCutoff) {
        el.setAttribute("data-scroll-reveal", "pending");
        pending.push(el);
      } else {
        el.setAttribute("data-scroll-reveal", "visible");
      }
    }

    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-scroll-reveal", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -36px 0px" }
    );

    pending.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      ref={progressRef}
      className={
        pathname === "/marketplace"
          ? "hidden"
          : "pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-zinc-900/75"
      }
      style={{ transform: "scaleX(0)", willChange: "transform" }}
    />
  );
}
