import Link from "next/link";

/** SalesFlow brand mark + wordmark. */
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="logo-gradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5eead4" />
            <stop offset="1" stopColor="#0d9488" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill="url(#logo-gradient)" />
        <path
          d="M10 21c3 2.6 9 2.4 9.6-1.4.5-3.5-9-1.6-8.6-5.6.4-3.5 6.8-4.2 10.4-1.6"
          stroke="#04201c"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[17px] font-bold tracking-tight text-white">SalesFlow</span>
    </Link>
  );
}
