type Coat = {
  eye: string;
  patches?: boolean;
  collar: "charm" | "bells";
};

const FUR = "#fffdf9";
const FUR_SHADE = "#e9e3e4";
const LINE = "#7d7078";
const PINK = "#efb3b0";
// Spaced exactly two radii apart, so the bells touch.
const BELL_R = 3.5;
const BELLS = [
  [76 - BELL_R * 2, 105.2],
  [76, 106],
  [76 + BELL_R * 2, 105.2],
];
const OUTLINE = {
  stroke: LINE,
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Leg({ x, shade, phase }: { x: number; shade?: boolean; phase: number }) {
  const d = `M${x} 90 V121`;
  return (
    <g
      className="cat-leg"
      fill="none"
      style={{
        transformOrigin: `${x}px 88px`,
        animationDelay: `calc(var(--step) * -${phase})`,
      }}
    >
      <path d={d} strokeWidth="15" />
      <path d={d} strokeWidth="11" stroke={shade ? FUR_SHADE : FUR} />
    </g>
  );
}

function Head({ eye, patches, collar }: Coat) {
  return (
    <g>
      {collar === "charm" ? (
        <>
          <path d="M52 92 Q76 108 100 92" fill="none" stroke="#9d8be0" strokeWidth="9" />
          <circle cx="76" cy="109" r="7" fill="#7046b8" stroke="none" />
        </>
      ) : (
        <>
          <path d="M54 93 Q76 109 98 93" fill="none" stroke="#9d8be0" strokeWidth="6" />
          {BELLS.map(([x, y]) => (
            <g key={x} stroke="#94691a" strokeWidth="0.8">
              <circle cx={x} cy={y} r={BELL_R} fill="#f0bd3a" />
              <path d={`M${x - 3} ${y} H${x + 3} M${x} ${y + 1} V${y + 2.7}`} />
            </g>
          ))}
        </>
      )}

      <path d="M38 48 L36 10 L66 28 Z" fill={patches ? "#dcb594" : FUR} />
      <path d="M114 48 L116 10 L86 28 Z" fill={patches ? "#8f8178" : FUR} />
      <path d="M43 36 L42 20 L55 28 Z M109 36 L110 20 L97 28 Z" fill={PINK} stroke="none" />
      <ellipse cx="76" cy="60" rx="44" ry="37" fill={FUR} />
      {patches ? (
        <g stroke="none">
          <path
            d="M74 24 C48 23 33 42 33 61 C34 72 40 76 49 74 C63 72 69 54 74 24 Z"
            fill="#a39489"
          />
          <path d="M78 24 C102 24 118 40 119 58 C108 63 89 53 78 24 Z" fill="#e3bd9b" />
        </g>
      ) : null}

      <g className="cat-eyes" stroke="none">
        <ellipse cx="58" cy="60" rx="7" ry="8" fill={eye} />
        <ellipse cx="94" cy="60" rx="7" ry="8" fill={eye} />
        <ellipse cx="59" cy="60" rx="3.2" ry="6.5" fill="#1c1613" />
        <ellipse cx="95" cy="60" rx="3.2" ry="6.5" fill="#1c1613" />
        <circle cx="61" cy="57" r="1.8" fill="#fff" />
        <circle cx="97" cy="57" r="1.8" fill="#fff" />
      </g>
      <path d="M71 72 H81 L76 78 Z" fill={PINK} />
      <path d="M76 78 C75 85 67 85 65 81 M76 78 C77 85 85 85 87 81" fill="none" />
      <path
        d="M46 75 L22 71 M46 80 L24 84 M106 75 L130 71 M106 80 L128 84"
        fill="none"
        strokeWidth="1.4"
      />
    </g>
  );
}

function WalkingCat({ className, ...coat }: Coat & { className: string }) {
  return (
    <div className={`cat ${className}`}>
      <div className="cat-turn">
        <svg
          viewBox="0 0 190 130"
          className="block h-auto w-full overflow-visible"
          {...OUTLINE}
        >
          <Leg x={70} shade phase={0.5} />
          <Leg x={148} shade phase={0} />
          <Leg x={54} phase={1.5} />
          <Leg x={133} phase={1} />
          <g className="cat-body">
            <g className="cat-tail" fill="none">
              <path d="M48 72 C20 68 12 42 26 22" strokeWidth="14" />
              <path d="M48 72 C20 68 12 42 26 22" stroke={FUR} strokeWidth="10" />
            </g>
            <path
              d="M50 60 C74 53 112 60 146 60 C170 64 168 98 146 102 C118 106 88 106 58 103 C32 100 32 66 50 60 Z"
              fill={FUR}
            />
            {coat.patches ? (
              <path
                d="M66 57 C86 55 104 58 112 59 C108 76 78 80 66 57 Z"
                fill="#a39489"
                stroke="none"
              />
            ) : null}
            <g transform="translate(93 7) scale(0.72)">
              <Head {...coat} />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

function SittingCat({ className, ...coat }: Coat & { className: string }) {
  const tail = "M106 158 C150 162 154 124 138 106";
  return (
    <svg viewBox="0 0 160 170" className={`h-auto overflow-visible ${className}`} {...OUTLINE}>
      <g className="cat-tail" fill="none" style={{ transformOrigin: "106px 158px" }}>
        <path d={tail} strokeWidth="16" />
        <path d={tail} stroke={FUR} strokeWidth="12" />
      </g>
      <path d="M52 84 C34 108 28 169 44 169 H108 C124 169 118 108 100 84 Z" fill={FUR} />
      <path d="M64 169 V138 M88 169 V138 M76 169 V148" fill="none" />
      <Head {...coat} />
    </svg>
  );
}

const MIKI: Coat = { eye: "#8fa66a", patches: true, collar: "charm" };
const SNOWY: Coat = { eye: "#d0a556", collar: "bells" };

/** Miki and Snowy pacing along the top edge of whatever block comes next. */
export function CatWalk() {
  return (
    <div className="cat-walk" aria-hidden>
      <WalkingCat className="cat-miki" {...MIKI} />
      <WalkingCat className="cat-snowy" {...SNOWY} />
    </div>
  );
}

/** Miki and Snowy sitting on the top edge of whatever block comes next. */
export function CatsSitting() {
  return (
    <div
      role="img"
      aria-label="Miki and Snowy, two cats, sitting side by side"
      className="mx-auto flex max-w-7xl items-end justify-center gap-2 px-5 sm:px-8 md:justify-end"
    >
      <SittingCat className="w-32 md:w-40" {...MIKI} />
      <SittingCat className="w-24 md:w-30" {...SNOWY} />
    </div>
  );
}
