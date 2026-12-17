import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#e6e2da] bg-[#faf8f4] text-zinc-700">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-10">
        {/* Top Minimal Brand Signature */}
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5 text-zinc-950 group">
            <span className="w-8 h-8 rounded-xl bg-zinc-900 group-hover:bg-blue-600 text-white flex items-center justify-center text-xs font-semibold tracking-tight transition-colors">
              UC
            </span>
            <span className="font-serif tracking-tight text-xl text-zinc-950">
              Urban Company
            </span>
          </Link>
        </div>

        {/* 4-Column Minimal Editorial Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 text-sm">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-zinc-950">Company</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-600">
              <li>
                <Link href="/#trust-stage" className="hover:text-zinc-950 transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/#hero-stage" className="hover:text-zinc-950 transition-colors">
                  Service standards
                </Link>
              </li>
              <li>
                <Link href="/bookings" className="hover:text-zinc-950 transition-colors">
                  Terms &amp; conditions
                </Link>
              </li>
              <li>
                <Link href="/bookings" className="hover:text-zinc-950 transition-colors">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/pros/pro-rajesh" className="hover:text-zinc-950 transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-zinc-950">For customers</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-600">
              <li>
                <Link href="/#trust-stage" className="hover:text-zinc-950 transition-colors">
                  UC reviews
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-zinc-950 transition-colors">
                  Categories near you
                </Link>
              </li>
              <li>
                <Link href="/bookings" className="hover:text-zinc-950 transition-colors">
                  My bookings
                </Link>
              </li>
              <li>
                <Link href="/bookings" className="hover:text-zinc-950 transition-colors">
                  Contact desk
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-zinc-950">For professionals</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-600">
              <li>
                <Link href="/pros/pro-rajesh" className="hover:text-zinc-950 transition-colors">
                  Register as a professional
                </Link>
              </li>
              <li>
                <Link href="/pros/pro-ananya" className="hover:text-zinc-950 transition-colors">
                  Partner standards
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-zinc-950">Social links</h3>
            <div className="flex items-center gap-2.5">
              <Link
                href="/#trust-stage"
                aria-label="X Twitter"
                className="dock-spring w-9 h-9 rounded-full border border-[#e6e2da] bg-white hover:border-zinc-900 hover:-translate-y-0.5 flex items-center justify-center text-zinc-700 hover:text-zinc-950"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Link>
              <Link
                href="/#trust-stage"
                aria-label="Facebook"
                className="dock-spring w-9 h-9 rounded-full border border-[#e6e2da] bg-white hover:border-zinc-900 hover:-translate-y-0.5 flex items-center justify-center text-zinc-700 hover:text-zinc-950"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.3l.7-3H13V9.5c0-.28.22-.5.5-.5z" />
                </svg>
              </Link>
              <Link
                href="/#trust-stage"
                aria-label="Instagram"
                className="dock-spring w-9 h-9 rounded-full border border-[#e6e2da] bg-white hover:border-zinc-900 hover:-translate-y-0.5 flex items-center justify-center text-zinc-700 hover:text-zinc-950"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </Link>
              <Link
                href="/#trust-stage"
                aria-label="LinkedIn"
                className="dock-spring w-9 h-9 rounded-full border border-[#e6e2da] bg-white hover:border-zinc-900 hover:-translate-y-0.5 flex items-center justify-center text-zinc-700 hover:text-zinc-950"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.21 16.16 8.21C14.37 8.21 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </Link>
            </div>

            <div className="flex flex-col gap-2 pt-1 max-w-[168px]">
              <Link
                href="/services"
                className="dock-spring rounded-xl bg-zinc-900 hover:bg-zinc-800 hover:-translate-y-0.5 text-white px-3.5 py-2 flex items-center gap-2.5"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
                  <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                </svg>
                <div className="leading-none">
                  <div className="text-[9px] text-zinc-300">Download on the</div>
                  <div className="text-xs font-semibold mt-0.5">App Store</div>
                </div>
              </Link>

              <Link
                href="/services"
                className="dock-spring rounded-xl bg-zinc-900 hover:bg-zinc-800 hover:-translate-y-0.5 text-white px-3.5 py-2 flex items-center gap-2.5"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
                  <path d="M3.61 1.814L13.793 12 3.61 22.186a1.48 1.48 0 0 1-.61-1.2V3.014c0-.482.22-.92.61-1.2zm1.42-.83l10.67 6.16-2.51 2.51L5.03.984zm11.88 6.85l3.01 1.74c1.05.61 1.05 2.13 0 2.74l-3.01 1.74-2.82-2.82 2.82-2.82zM5.03 23.016l8.16-8.67 2.51 2.51-10.67 6.16z" />
                </svg>
                <div className="leading-none">
                  <div className="text-[9px] text-zinc-300 uppercase">Get it on</div>
                  <div className="text-xs font-semibold mt-0.5">Google Play</div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Hairline Legal & Service Strip */}
        <div className="pt-6 border-t border-[#e6e2da] flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
          <span>
            © 2026 Urban Company · Fixed-rate home services &amp; hardware across 50+ cities
          </span>
          <span>Helpline 1800-123-4567 (7 AM – 10 PM) · Free 2-hr reschedule</span>
        </div>
      </div>
    </footer>
  );
}
