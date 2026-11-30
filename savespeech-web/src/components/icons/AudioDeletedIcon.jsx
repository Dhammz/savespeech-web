import React from "react";

export default function AudioDeletedIcon({ className = "h-6 w-6" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 7h15" />
      <path d="M9.5 7V4.75h5V7" />
      <path d="m6 7 .85 12.25h10.3L18 7" />
      <path d="M10 10.5v5.5M14 10.5v5.5" />
    </svg>
  );
}
