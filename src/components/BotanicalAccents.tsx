interface DoodleProps {
  className?: string;
}

export function LotusDoodle({ className = 'w-10 h-10 text-[#A3B18A]' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M24 9C20.5 16 19.5 23.5 24 31C28.5 23.5 27.5 16 24 9Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 31C17 28.5 12 23 11 15.5C16.5 17 21 22 24 31Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 31C31 28.5 36 23 37 15.5C31.5 17 27 22 24 31Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 34.5C15 36.8 33 36.8 39 34.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

export function SunDoodle({ className = 'w-10 h-10 text-[#C98B6B]' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="24"
        cy="26"
        r="8.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M24 10V13.5M12.5 15L15 17.5M35.5 15L33 17.5M8 26H11.5M36.5 26H40"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M11 36.5H37"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

export function LeafBranchDoodle({ className = 'w-10 h-10 text-[#3A5A40]' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 37C16 28 24 19 36 11"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M21 26C15.5 24 14 18.5 16.5 14C21.5 15.5 23.5 20.5 21 26Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M26 21C32 22 35.5 26.5 34.5 32C29 31.5 25.5 27 26 21Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
