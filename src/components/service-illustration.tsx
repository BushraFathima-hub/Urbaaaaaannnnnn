import React from "react";

export function ServiceIllustration({
  categorySlug,
  className = "w-10 h-10",
}: {
  categorySlug: string;
  className?: string;
}) {
  switch (categorySlug) {
    case "appliances":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="10" width="40" height="18" rx="4" fill="#F4F4F5" stroke="#09090B" strokeWidth="1.75" />
          <path d="M10 22h28" stroke="#09090B" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="37" cy="16" r="2" fill="#10B981" />
          <path d="M14 33c0 3-2 4-2 6M24 33c0 3-2 4-2 6M34 33c0 3-2 4-2 6" stroke="#2563EB" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "cleaning":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="6" fill="#F4F4F5" stroke="#09090B" strokeWidth="1.75" />
          <path d="M16 28l16-12" stroke="#09090B" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M29 13l2-4 2 4 4 2-4 2-2 4-2-4-4-2 4-2Z" fill="#2563EB" />
          <circle cx="17" cy="17" r="2.2" fill="#10B981" />
        </svg>
      );
    case "salon":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="17" fill="#F4F4F5" stroke="#09090B" strokeWidth="1.75" />
          <path d="M24 12c4.5 6 7.5 10.5 7.5 15a7.5 7.5 0 1 1-15 0c0-4.5 3-9 7.5-15Z" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.75" />
          <circle cx="35" cy="13" r="2.5" fill="#10B981" />
        </svg>
      );
    case "trades":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="8" fill="#F4F4F5" stroke="#09090B" strokeWidth="1.75" />
          <path d="M26 12L17 25h7l-2 11 9-13h-7l2-11Z" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
      );
    case "painting":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="9" y="9" width="26" height="11" rx="3" fill="#DBEAFE" stroke="#09090B" strokeWidth="1.75" />
          <path d="M35 14.5h4v9.5l-15 3v11" stroke="#09090B" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="21" y="34" width="6" height="8" rx="2" fill="#09090B" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="11" y="6" width="26" height="36" rx="5" fill="#F4F4F5" stroke="#09090B" strokeWidth="1.75" />
          <rect x="16" y="12" width="16" height="9" rx="2" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
          <circle cx="24" cy="31" r="4" stroke="#09090B" strokeWidth="1.75" />
          <circle cx="24" cy="31" r="1.5" fill="#10B981" />
        </svg>
      );
  }
}
