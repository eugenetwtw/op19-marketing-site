export function StarMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 120"
      aria-hidden="true"
      fill="currentColor"
    >
      <polygon points="40,0 48,42 80,42 54,62 64,104 40,78 16,104 26,62 0,42 32,42" />
      <polygon points="40,18 72,60 40,102 8,60" opacity="0.0" />
    </svg>
  );
}

export function Walkers({ className = "" }: { className?: string }) {
  const people = [
    { x: 24, lean: -8, bag: true, tone: 1 },
    { x: 78, lean: -6, bag: false, tone: 0.55 },
    { x: 130, lean: -7, bag: true, tone: 1 },
    { x: 184, lean: -5, bag: true, tone: 0.7 },
    { x: 236, lean: -8, bag: true, tone: 1 },
    { x: 292, lean: 0, bag: false, tone: 1 },
    { x: 344, lean: 7, bag: true, tone: 1 },
    { x: 398, lean: 6, bag: false, tone: 0.55 },
    { x: 450, lean: 8, bag: true, tone: 1 },
    { x: 504, lean: 5, bag: true, tone: 0.7 },
    { x: 556, lean: 7, bag: true, tone: 1 },
  ];

  return (
    <svg
      className={className}
      viewBox="0 0 640 96"
      aria-hidden="true"
      fill="currentColor"
    >
      <rect x="16" y="84" width="608" height="3.5" rx="1" />
      {people.map((person) => (
        <g
          key={person.x}
          transform={`translate(${person.x} 10) rotate(${person.lean} 16 70)`}
          opacity={person.tone}
        >
          <circle cx="16" cy="10" r="6.5" />
          <path d="M11 20c0-1 10-1 10 0l3 20h-4l-1 28h-5l-1-20-1 20H7l-1-28H2z" />
          {person.bag ? <rect x="22" y="34" width="8" height="10" rx="1" /> : null}
        </g>
      ))}
    </svg>
  );
}
