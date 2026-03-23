import React from "react";

export default function Logo({ size = 32, className = "" }) {
  return (
    <svg
      className={`pg-logo-svg ${className}`}
      style={{ width: size, height: size, flexShrink: 0 }}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="32" cy="32" r="30" fill="#0E1018" />
      <path d="M32 4 A28 28 0 0 1 60 32" stroke="#3AABF0" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M60 32 A28 28 0 0 1 32 60" stroke="#1C6A9A" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M32 60 A28 28 0 0 1 4 32" stroke="#3AABF0" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M4 32 A28 28 0 0 1 32 4" stroke="#1C6A9A" strokeWidth="7" fill="none" strokeLinecap="round" />
      <rect x="27" y="14" width="10" height="36" rx="2" fill="#F5A000" />
      <rect x="14" y="27" width="36" height="10" rx="2" fill="#F5A000" />
    </svg>
  );
}
