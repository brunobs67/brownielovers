const DOTS = [
  [58, 32], [54.5, 45], [45, 54.5], [32, 58], [19, 54.5], [9.5, 45],
  [6, 32], [9.5, 19], [19, 9.5], [32, 6], [45, 9.5], [54.5, 19],
];

export const LogoMark = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <g fill="#F8C8DC">
      {DOTS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="7" />)}
      <circle cx="32" cy="32" r="26" />
    </g>
    <circle cx="32" cy="32" r="22" fill="#FFFDF9" />
    <rect x="17" y="31" width="30" height="15" rx="3.5" fill="#4E342E" />
    <rect x="17" y="28" width="30" height="7" rx="3.5" fill="#6D4C41" />
    <path d="M32 27.5C25.5 22.5 26.5 15.5 32 18.8C37.5 15.5 38.5 22.5 32 27.5Z" fill="#D87093" />
  </svg>
);

export const Logo = ({ light = false, onClick, testId = "brand-logo" }) => (
  <a href="#inicio" onClick={onClick} data-testid={testId} className="group flex items-center gap-2.5">
    <LogoMark className="w-10 h-10 transition-transform duration-500 group-hover:rotate-[20deg]" />
    <span className="leading-none">
      <span className={`block font-display text-xl font-semibold tracking-tight ${light ? "text-cream" : "text-choco"}`}>
        Brownie
      </span>
      <span className="block font-script text-xl -mt-1 text-raspberry">Lovers</span>
    </span>
  </a>
);

export const WhatsIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42 2.52 0 4.88.98 6.66 2.77a9.36 9.36 0 0 1 2.76 6.66c0 5.2-4.23 9.42-9.43 9.42zm8.02-17.44A11.27 11.27 0 0 0 12.05.75C5.8.75.72 5.83.72 12.08c0 2 .52 3.95 1.52 5.66L.62 23.25l5.65-1.48a11.3 11.3 0 0 0 5.78 1.47c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.31-8.01z" />
  </svg>
);
