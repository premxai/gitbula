export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      fill="none"
      aria-hidden
    >
      <defs>
        <radialGradient id="gitbula-core" cx="0" cy="0" r="1" gradientTransform="translate(64 64) rotate(90) scale(38)">
          <stop stopColor="#FFF5D8" />
          <stop offset=".28" stopColor="#FFBC9F" />
          <stop offset=".58" stopColor="#7465EE" />
          <stop offset="1" stopColor="#10256F" />
        </radialGradient>
        <linearGradient id="gitbula-orbit" x1="19" y1="24" x2="111" y2="105">
          <stop stopColor="#7064E8" />
          <stop offset=".52" stopColor="#A58EFF" />
          <stop offset="1" stopColor="#F1A7AD" />
        </linearGradient>
      </defs>

      <path d="M29 57A40 40 0 0 1 51 24" stroke="url(#gitbula-orbit)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M77 19A40 40 0 0 1 104 52" stroke="url(#gitbula-orbit)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M104 75a40 40 0 0 1-28 32" stroke="url(#gitbula-orbit)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M53 108A40 40 0 0 1 24 79" stroke="url(#gitbula-orbit)" strokeWidth="2.2" strokeLinecap="round" />

      <path
        d="M64 19c3 27 8 40 37 45-29 4-34 18-37 45-3-27-8-41-37-45 29-5 34-18 37-45Z"
        fill="url(#gitbula-core)"
        stroke="#24347D"
        strokeWidth="1.1"
      />
      <path d="M64 43c1.6 12 5.2 18 17 21-11.8 2.4-15.4 8.8-17 21-1.6-12.2-5.2-18.6-17-21 11.8-3 15.4-9 17-21Z" fill="#FFE8C4" />

      <circle cx="94" cy="34" r="7" fill="#7768E7" stroke="#5A4DC8" />
      <circle cx="24" cy="94" r="6.5" fill="#F3A5AB" stroke="#E58F98" />
      <path d="M31 18c.7 5.2 2.7 7.2 7.7 8-5 .8-7 2.8-7.7 8-.8-5.2-2.8-7.2-7.8-8 5-.8 7-2.8 7.8-8Z" fill="#7567E8" />
      <path d="M95 76c.8 6 3 8.2 8.7 9.1-5.7.9-7.9 3.1-8.7 9.1-.9-6-3.1-8.2-8.8-9.1 5.7-.9 7.9-3.1 8.8-9.1Z" fill="#27377E" />
      <path d="M40 37c.5 3.8 2 5.3 5.7 5.9-3.7.6-5.2 2.1-5.7 5.9-.6-3.8-2.1-5.3-5.8-5.9 3.7-.6 5.2-2.1 5.8-5.9Z" fill="#F4C2B5" />
      <circle cx="44" cy="20" r="1.8" fill="#7768E7" />
      <circle cx="88" cy="101" r="1.8" fill="#F0A8AE" />
    </svg>
  );
}
