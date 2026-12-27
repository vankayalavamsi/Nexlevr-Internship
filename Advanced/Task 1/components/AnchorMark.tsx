export default function AnchorMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 240"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g
        stroke="currentColor"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* ring */}
        <circle cx="110" cy="32" r="15" />
        {/* shank */}
        <path d="M110 47v103" />
        {/* stock */}
        <path d="M62 68h96" />
        {/* arms */}
        <path d="M46 142a64 64 0 0 0 128 0" />
        {/* flukes */}
        <path d="M46 142 30 128" />
        <path d="M174 142l16-14" />
      </g>
      {/* rope wraps */}
      <g
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.45"
      >
        <path d="M96 80l28 13" />
        <path d="M96 104l28 13" />
      </g>
    </svg>
  );
}
