export default function BellsAlarmsIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="bells-alarms-clip">
          <rect x="28" y="14" width="44" height="72" rx="12" />
        </clipPath>
      </defs>

      {/* sound waves - left */}
      <path d="M16 40a20 20 0 0 0 0 20" fill="none" stroke="#3B3F8C" strokeWidth="3" strokeLinecap="round" />
      <path d="M8 32a30 30 0 0 0 0 36" fill="none" stroke="#3B3F8C" strokeWidth="3" strokeLinecap="round" />

      {/* sound waves - right */}
      <path d="M84 40a20 20 0 0 1 0 20" fill="none" stroke="#3B3F8C" strokeWidth="3" strokeLinecap="round" />
      <path d="M92 32a30 30 0 0 1 0 36" fill="none" stroke="#3B3F8C" strokeWidth="3" strokeLinecap="round" />

      {/* device body */}
      <rect x="28" y="14" width="44" height="72" rx="12" fill="#FDF2F8" stroke="#3B3F8C" strokeWidth="3" />
      <g clipPath="url(#bells-alarms-clip)">
        <rect x="28" y="14" width="44" height="28" fill="#B8A4EE" />
      </g>
      <line x1="28" y1="42" x2="72" y2="42" stroke="#3B3F8C" strokeWidth="2.5" />

      {/* status ring in purple section */}
      <circle cx="50" cy="28" r="8" fill="none" stroke="#3B3F8C" strokeWidth="2.5" />
      <path d="M50 23v3.5" stroke="#3B3F8C" strokeWidth="2" strokeLinecap="round" />

      {/* bell */}
      <path
        d="M50 50c-7.5 0-11.5 6-11.5 14.5v7c0 2.2-1 3.3-3 4.3h29c-2-1-3-2.1-3-4.3v-7c0-8.5-4-14.5-11.5-14.5Z"
        fill="#FBC4BE"
        stroke="#3B3F8C"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M44.5 78a5.5 5.5 0 0 0 11 0" fill="none" stroke="#3B3F8C" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="47" r="2.2" fill="#3B3F8C" />
    </svg>
  );
}
