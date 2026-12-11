/** Flat vector pictures for the abstract words of the C1 lectures (Day 7). Same outline and palette
 * as StoryArt. Each picture shows the SHADE of a word, not a translation: the scale that tips for
 * assess, the magnifier that follows traces for deduce, the ripples that spread for ponder, the
 * gavel for a jury that deliberates. They move only while their own sentence is being said. */
import type { ReactNode } from "react";

const INK = "#24305e";
const CORAL = "#ff7a6b";
const SUN = "#ffd166";
const MINT = "#7fd8b5";
const SKY = "#8ecbff";
const WOOD = "#f2c078";
const LAV = "#e6defa";
const NAVY = "#4a5a9e";
const W = 3;

type P = { on: boolean };
const a = (on: boolean, cls: string) => (on ? cls : "");
const line = { stroke: INK, strokeWidth: W, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const box = { transformBox: "fill-box" as const, transformOrigin: "center" };

/** assess, take into consideration, strike a balance: weighing two sides */
const Scales = ({ on }: P) => (
  <g>
    <path d="M32 10v42M20 56h24" {...line} />
    <g className={a(on, "haru-a-tilt")} style={{ transformOrigin: "32px 14px" }}>
      <path d="M10 16h44" {...line} />
      <path d="M10 16 4 34h12Z" fill={SUN} {...line} />
      <path d="M54 16 48 34h12Z" fill={MINT} {...line} />
    </g>
    <circle cx="32" cy="14" r="3.5" fill="#fff" {...line} />
  </g>
);

/** deduce: follow the traces to the conclusion */
const Magnifier = ({ on }: P) => (
  <g>
    <path d="M8 54h4M16 50h4M24 54h4" {...line} strokeDasharray="1 5" />
    <g className={a(on, "haru-a-slide")}>
      <circle cx="28" cy="26" r="15" fill="#fff" {...line} />
      <path d="M20 22q4-6 11-4" fill="none" stroke={SKY} strokeWidth="3" strokeLinecap="round" />
      <path d="M39 37l15 15" {...line} strokeWidth="6" />
      <path d="M24 28h8M28 24v8" {...line} className={a(on, "haru-a-wave")} />
    </g>
  </g>
);

/** baffle: head spinning, not understanding */
const Dizzy = ({ on }: P) => (
  <g>
    <circle cx="32" cy="36" r="20" fill={LAV} {...line} />
    <g className={a(on, "haru-a-spin")} style={{ ...box }}>
      <path d="M20 30a4 4 0 1 1 4 4 2 2 0 1 1-2-2" fill="none" {...line} strokeWidth="2.5" />
    </g>
    <g className={a(on, "haru-a-spin")} style={{ ...box }}>
      <path d="M40 30a4 4 0 1 1 4 4 2 2 0 1 1-2-2" fill="none" {...line} strokeWidth="2.5" />
    </g>
    <path d="M22 48q5-4 10 0t10 0" fill="none" {...line} />
    <g className={a(on, "haru-a-bob")}>
      <path d="M26 8q0-5 6-5t6 5q0 4-6 6" fill="none" {...line} />
      <circle cx="32" cy="20" r="1.5" fill={INK} />
    </g>
  </g>
);

/** estimate: a rough size, not the exact number */
const Ruler = ({ on }: P) => (
  <g>
    <path d="M18 14q5-5 10 0t10 0t10 0M18 24q5-5 10 0t10 0t10 0" fill="none" stroke={CORAL} strokeWidth="4" strokeLinecap="round" className={a(on, "haru-a-wave")} />
    <rect x="6" y="36" width="52" height="16" rx="3" fill={SUN} {...line} />
    <path d="M14 36v7M22 36v5M30 36v7M38 36v5M46 36v7" {...line} />
  </g>
);

/** deliberate: a jury reaching a verdict */
const Gavel = ({ on }: P) => (
  <g>
    <rect x="30" y="52" width="28" height="7" rx="2" fill={WOOD} {...line} />
    <g className={a(on, "haru-a-hit")} style={{ transformOrigin: "20px 46px" }}>
      <path d="M22 44 44 22" {...line} strokeWidth="5" />
      <rect x="28" y="8" width="26" height="14" rx="4" fill={WOOD} {...line} transform="rotate(45 41 15)" />
    </g>
    <path d="M44 46l4 4M52 44l5 1M48 38l5-3" {...line} className={a(on, "haru-a-wave")} />
  </g>
);

/** reflect: look back at yourself */
const Mirror = ({ on }: P) => (
  <g>
    <ellipse cx="32" cy="26" rx="18" ry="21" fill={SKY} {...line} />
    <rect x="28" y="46" width="8" height="12" rx="2" fill={WOOD} {...line} />
    <g className={a(on, "haru-a-sweep")}>
      <path d="M22 16l6-6M20 28l16-16" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </g>
    <circle cx="32" cy="28" r="5" fill="#fff" opacity="0.8" />
  </g>
);

/** dilemma: two ways, cannot choose both */
const Crossroads = ({ on }: P) => (
  <g>
    <path d="M32 8v48M24 56h16" {...line} />
    <path d="M30 12H10l-5 6 5 6h20Z" fill={CORAL} {...line} className={a(on, "haru-a-wave")} />
    <path d="M34 30h20l5 6-5 6H34Z" fill={MINT} {...line} className={a(on, "haru-a-wave2")} />
  </g>
);

/** paradox: two things that fight inside one statement */
const Paradox = ({ on }: P) => (
  <g>
    <g className={a(on, "haru-a-slide")}>
      <path d="M4 24h24M22 17l7 7-7 7" fill="none" stroke={CORAL} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <g className={a(on, "haru-a-slide2")}>
      <path d="M60 42H36M42 35l-7 7 7 7" fill="none" stroke={NAVY} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <path d="M32 8v10M32 30v4M32 46v10" {...line} strokeDasharray="1 5" />
  </g>
);

/** hunch, intuition: a spark with no evidence behind it */
const Bolt = ({ on }: P) => (
  <g>
    <path d="M36 4 16 36h13l-5 24 24-34H34Z" fill={SUN} {...line} className={a(on, "haru-a-flicker")} />
    <path d="M8 18l5 3M56 20l-5 3M6 44l5-2" {...line} className={a(on, "haru-a-wave")} />
  </g>
);

/** guesswork: a roll of the dice */
const Dice = ({ on }: P) => (
  <g className={a(on, "haru-a-shake")} style={{ transformOrigin: "32px 34px" }}>
    <rect x="12" y="14" width="40" height="40" rx="8" fill="#fff" {...line} />
    <circle cx="23" cy="25" r="3" fill={INK} />
    <circle cx="41" cy="25" r="3" fill={INK} />
    <circle cx="32" cy="34" r="3" fill={INK} />
    <circle cx="23" cy="43" r="3" fill={INK} />
    <circle cx="41" cy="43" r="3" fill={INK} />
  </g>
);

/** plausible: sounds reasonable, ticks the box */
const CheckBubble = ({ on }: P) => (
  <g>
    <path d="M10 10h44a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H30L20 54V42H10a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4Z" fill="#fff" {...line} />
    <path pathLength={1} d="M19 26l9 9 17-17" fill="none" stroke={MINT} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className={a(on, "haru-a-draw")} />
  </g>
);

/** grasp: the hand closes around the idea */
const Grasp = ({ on }: P) => (
  <g>
    <circle cx="32" cy="32" r="10" fill={SUN} {...line} className={a(on, "haru-a-pulse")} style={{ transformOrigin: "32px 32px" }} />
    <g className={a(on, "haru-a-grabl")}>
      <path d="M6 16q16 4 16 16T6 48" fill="none" {...line} strokeWidth="5" />
    </g>
    <g className={a(on, "haru-a-grabr")}>
      <path d="M58 16Q42 20 42 32T58 48" fill="none" {...line} strokeWidth="5" />
    </g>
  </g>
);

/** ponder: a stone sinks, thoughts spread in rings */
const Ripples = ({ on }: P) => (
  <g>
    <circle cx="32" cy="10" r="4" fill={NAVY} {...line} className={a(on, "haru-a-bob")} />
    <ellipse cx="32" cy="42" rx="26" ry="9" fill="none" stroke={SKY} strokeWidth="3" className={a(on, "haru-a-ripple")} style={{ transformOrigin: "32px 42px" }} />
    <ellipse cx="32" cy="42" rx="26" ry="9" fill="none" stroke={SKY} strokeWidth="3" className={a(on, "haru-a-ripple2")} style={{ transformOrigin: "32px 42px" }} />
    <ellipse cx="32" cy="42" rx="12" ry="4" fill={SKY} {...line} />
  </g>
);

/** gather: you hear it from someone */
const Ear = ({ on }: P) => (
  <g>
    <path d="M26 56c-8-1-10-8-8-16 0-12 6-26 20-26 10 0 14 8 12 16-2 8-12 10-12 18 0 4-4 9-12 8Z" fill={WOOD} {...line} />
    <path d="M30 28q8-8 12 2-6 2-8 8" fill="none" {...line} />
    <path d="M8 22q-4 10 0 20M2 16q-8 16 0 32" fill="none" {...line} className={a(on, "haru-a-wave")} />
  </g>
);

/** reckon, query: a plain question */
const Qmark = ({ on }: P) => (
  <g className={a(on, "haru-a-bob")}>
    <path d="M10 8h44a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H30L20 56V44H10a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4Z" fill={LAV} {...line} />
    <path d="M25 22q0-8 7-8t7 7q0 5-7 8v3" fill="none" {...line} strokeWidth="4" />
    <circle cx="32" cy="38" r="2" fill={INK} />
  </g>
);

/** discriminate: one person pushed apart by a wall */
const Split = ({ on }: P) => (
  <g>
    <circle cx="14" cy="20" r="7" fill={SUN} {...line} />
    <path d="M4 46q10-16 20 0Z" fill={SUN} {...line} />
    <g className={a(on, "haru-a-away")}>
      <circle cx="50" cy="20" r="7" fill={MINT} {...line} />
      <path d="M40 46q10-16 20 0Z" fill={MINT} {...line} />
    </g>
    <rect x="29" y="8" width="6" height="46" rx="2" fill={INK} />
    <path d="M26 24l12 12M38 24 26 36" stroke={CORAL} strokeWidth="4" strokeLinecap="round" />
  </g>
);

/** speculate: seeing the future in a crystal ball, no proof */
const Crystal = ({ on }: P) => (
  <g>
    <path d="M14 56h36l-5-10H19Z" fill={WOOD} {...line} />
    <circle cx="32" cy="28" r="19" fill={LAV} {...line} />
    <path d="M22 20q3-6 10-6" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <path d="M32 24l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill={SUN} {...line} strokeWidth="2" className={a(on, "haru-a-pulse")} style={{ transformOrigin: "32px 31px" }} />
  </g>
);

/** assume, presume: a dotted outline, taken as true without checking */
const DottedCheck = ({ on }: P) => (
  <g className={a(on, "haru-a-wave")}>
    <rect x="8" y="8" width="48" height="48" rx="10" fill="none" stroke={INK} strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
    <path d="M20 33l9 9 16-18" fill="none" stroke={MINT} strokeWidth="6" strokeDasharray="1 8" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** justify: a shield with a reason behind it */
const Shield = ({ on }: P) => (
  <g className={a(on, "haru-a-pulse")} style={{ transformOrigin: "32px 34px" }}>
    <path d="M32 6 10 14v16c0 14 9 22 22 28 13-6 22-14 22-28V14Z" fill={SKY} {...line} />
    <path d="M21 31l8 8 14-16" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** curriculum: the planned road of a course */
const Roadmap = ({ on }: P) => (
  <g>
    <path pathLength={1} d="M12 56C12 42 52 46 52 32S14 26 18 14" fill="none" stroke={CORAL} strokeWidth="5" strokeLinecap="round" className={a(on, "haru-a-draw")} />
    <circle cx="12" cy="56" r="4" fill="#fff" {...line} />
    <path d="M18 14V4l12 4-12 4" fill={SUN} {...line} />
  </g>
);

/** tuition: the fee */
const Coin = ({ on }: P) => (
  <g className={a(on, "haru-a-coin")} style={{ transformOrigin: "32px 32px" }}>
    <circle cx="32" cy="32" r="21" fill={SUN} {...line} />
    <circle cx="32" cy="32" r="15" fill="none" stroke={INK} strokeWidth="2" />
    <text x="32" y="40" textAnchor="middle" fontSize="22" fontWeight="800" fill={INK}>$</text>
  </g>
);

/** seminar: everyone talks */
const Discuss = ({ on }: P) => (
  <g>
    <path d="M4 6h26a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H14l-6 6v-6H4a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3Z" fill={SKY} {...line} className={a(on, "haru-a-pop")} />
    <path d="M60 22H36a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14l6 6v-6h4a3 3 0 0 0 3-3V25a3 3 0 0 0-3-3Z" fill={MINT} {...line} className={a(on, "haru-a-pop2")} />
    <path d="M10 44h22a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H20l-5 4v-4h-5a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3Z" fill={SUN} {...line} className={a(on, "haru-a-pop3")} />
  </g>
);

/** tutorial: working a problem through, pencil in hand */
const PencilSheet = ({ on }: P) => (
  <g>
    <rect x="8" y="6" width="38" height="50" rx="4" fill="#fff" {...line} />
    <path d="M15 18h24M15 27h24M15 36h14" {...line} />
    <g className={a(on, "haru-a-write")}>
      <path d="M36 52l4-12 18-18 8 8-18 18Z" fill={SUN} {...line} transform="translate(-6 -2)" />
    </g>
  </g>
);

/** cram: the clock is running, everything at once */
const Clock = ({ on }: P) => (
  <g>
    <circle cx="32" cy="36" r="20" fill="#fff" {...line} />
    <path d="M14 14l8 6M50 14l-8 6" {...line} strokeWidth="5" className={a(on, "haru-a-shake")} style={{ transformOrigin: "32px 14px" }} />
    <g className={a(on, "haru-a-spinfast")} style={{ transformOrigin: "32px 36px" }}>
      <path d="M32 36V22" {...line} />
    </g>
    <path d="M32 36l8 4" {...line} />
    <circle cx="32" cy="36" r="2.5" fill={INK} />
  </g>
);

/** mock exam: a rehearsal of the real paper */
const MockPaper = ({ on }: P) => (
  <g>
    <g className={a(on, "haru-a-slide")}>
      <rect x="18" y="6" width="38" height="48" rx="4" fill="none" stroke={INK} strokeWidth="3" strokeDasharray="5 4" />
    </g>
    <rect x="8" y="12" width="38" height="48" rx="4" fill="#fff" {...line} />
    <path d="M15 26h24M15 35h24M15 44h12" {...line} />
    <path d="M32 18h8" stroke={CORAL} strokeWidth="4" strokeLinecap="round" />
  </g>
);

/** conscientious: every task ticked off, one by one */
const Checklist = ({ on }: P) => (
  <g>
    <rect x="8" y="6" width="48" height="52" rx="5" fill="#fff" {...line} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <path d={`M16 ${20 + i * 14}h4`} {...line} strokeWidth="2" opacity="0" />
        <path
          pathLength={1}
          d={`M15 ${20 + i * 14}l4 4 7-8`}
          fill="none"
          stroke={MINT}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={a(on, "haru-a-draw")}
          style={on ? { animationDelay: `${i * 0.35}s` } : undefined}
        />
        <path d={`M31 ${22 + i * 14}h17`} {...line} strokeWidth="2.5" />
      </g>
    ))}
  </g>
);

/** knowledgeable: an open book with light coming out of it */
const Book = ({ on }: P) => (
  <g>
    <path d="M6 18q13-6 26 2v36Q19 48 6 54Z" fill="#fff" {...line} />
    <path d="M58 18q-13-6-26 2v36q13-8 26-2Z" fill={LAV} {...line} />
    <path d="M14 28q7-2 12 1M14 36q7-2 12 1" fill="none" {...line} strokeWidth="2" />
    <path d="M32 12V4M20 8l3 5M44 8l-3 5" {...line} className={a(on, "haru-a-wave")} />
  </g>
);

/** plagiarise: a copy passed off as your own */
const Copy = ({ on }: P) => (
  <g>
    <rect x="4" y="8" width="28" height="38" rx="3" fill="#fff" {...line} />
    <path d="M10 18h16M10 26h16M10 34h10" {...line} />
    <g className={a(on, "haru-a-slide")}>
      <path d="M33 30h10M39 25l5 5-5 5" fill="none" stroke={CORAL} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <rect x="36" y="16" width="26" height="38" rx="3" fill="#fff" stroke={INK} strokeWidth="3" strokeDasharray="4 3" />
    <text x="49" y="42" textAnchor="middle" fontSize="16" fontWeight="800" fill={CORAL}>©</text>
  </g>
);

/** self-study: just you, a desk lamp, a quiet room */
const Lamp = ({ on }: P) => (
  <g>
    <path d="M18 60h24M30 60V30" {...line} />
    <path d="M30 30 40 12" {...line} strokeWidth="5" />
    <path d="M34 8 52 16 44 30 28 22Z" fill={CORAL} {...line} />
    <path d="M30 28 20 56h32l-6-24Z" fill={SUN} opacity="0.45" className={a(on, "haru-a-flicker")} />
  </g>
);

/** graduate: the cap in the air */
const Cap = ({ on }: P) => (
  <g className={a(on, "haru-a-fly")}>
    <path d="M32 14 4 26l28 12 28-12Z" fill={NAVY} {...line} />
    <path d="M16 34v10q16 9 32 0V34" fill={NAVY} {...line} />
    <path d="M58 27v14" {...line} />
    <circle cx="58" cy="44" r="3" fill={SUN} {...line} />
  </g>
);

/** special needs: a little extra support */
const PlusHeart = ({ on }: P) => (
  <g className={a(on, "haru-a-pulse")} style={{ transformOrigin: "32px 34px" }}>
    <path d="M32 56C6 40 8 14 23 14c4 0 7 3 9 7 2-4 5-7 9-7 15 0 17 26-9 42Z" fill={CORAL} {...line} />
    <path d="M32 26v16M24 34h16" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
  </g>
);

/** give lessons in: the teacher at the board */
const Board = ({ on }: P) => (
  <g>
    <rect x="5" y="8" width="54" height="36" rx="3" fill="#3b8f78" {...line} />
    <path pathLength={1} d="M13 20h28M13 30h18" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" className={a(on, "haru-a-draw")} />
    <path d="M10 50h44" {...line} />
    <rect x="44" y="46" width="8" height="4" rx="1" fill="#fff" {...line} strokeWidth="2" />
  </g>
);

/** fate: a path laid out in the stars */
const Star = ({ on }: P) => (
  <g className={a(on, "haru-a-pulse")} style={{ transformOrigin: "32px 34px" }}>
    <path d="M32 6l8 17 18 2-13 13 3 18-16-9-16 9 3-18L6 25l18-2Z" fill={SUN} {...line} />
  </g>
);

/** a shopping basket of vegetables: bought, and done with (the present perfect of a finished thing) */
const Basket = ({ on }: P) => (
  <g>
    <g className={a(on, "haru-a-bob")}>
      <path d="M24 26c-2-8 2-14 8-14" fill="none" {...line} stroke="#5aa86b" />
      <path d="M22 28c2-9 8-11 10-4" fill={MINT} {...line} />
      <path d="M36 28c0-8 6-12 9-6" fill={CORAL} {...line} />
      <circle cx="30" cy="24" r="5" fill={SUN} {...line} />
    </g>
    <path d="M10 30h44l-5 24H15Z" fill={WOOD} {...line} />
    <path d="M22 34v16M32 34v16M42 34v16" {...line} strokeWidth="2" />
    <path d="M18 30c0-12 28-12 28 0" fill="none" {...line} />
  </g>
);

/** a piano keyboard: something started long ago and still going */
const Piano = ({ on }: P) => (
  <g>
    <rect x="6" y="20" width="52" height="30" rx="4" fill="#fff" {...line} />
    <path d="M16 20v30M26 20v30M36 20v30M46 20v30" {...line} strokeWidth="2" />
    <path d="M13 20v17h6V20M23 20v17h6V20M43 20v17h6V20" fill={INK} stroke={INK} strokeWidth="1" />
    <g className={a(on, "haru-a-bob")}>
      <path d="M34 14V4l10-2v9" fill="none" {...line} strokeWidth="2.5" />
      <circle cx="31.5" cy="14" r="3" fill={CORAL} stroke={INK} strokeWidth="2" />
      <circle cx="41.5" cy="11" r="3" fill={CORAL} stroke={INK} strokeWidth="2" />
    </g>
  </g>
);

/** someone who has just stopped running: the trace is still there */
const Runner = ({ on }: P) => (
  <g>
    <circle cx="36" cy="12" r="6" fill={SUN} {...line} />
    <path d="M34 20 26 36l10 6-4 14M26 36l-10 6M30 26l12 4 6-6" fill="none" {...line} />
    <g className={a(on, "haru-a-steam")}>
      <path d="M48 8c3 2 3 5 0 7M54 4c4 3 4 8 0 11" fill="none" {...line} strokeWidth="2.5" stroke={SKY} />
    </g>
    <path d="M6 58h52" {...line} strokeWidth="2" />
  </g>
);

/** a ball still in play */
const Ball = ({ on }: P) => (
  <g>
    <g className={a(on, "haru-a-bob")}>
      <circle cx="32" cy="30" r="18" fill="#fff" {...line} />
      <path d="M32 20l8 6-3 10H27l-3-10Z" fill={INK} stroke={INK} strokeWidth="1" />
      <path d="M32 12v8M40 26l8-3M37 36l5 8M27 36l-5 8M24 26l-8-3" {...line} strokeWidth="2" />
    </g>
    <path d="M14 58h36" {...line} strokeWidth="2" opacity="0.5" />
  </g>
);

/** a kettle on the boil: a fact anyone can check (water boils at 100 degrees) */
const Kettle = ({ on }: P) => (
  <g>
    <g className={a(on, "haru-a-steam")}>
      <path d="M26 14c-3-3 3-5 0-9M34 14c-3-3 3-5 0-9" fill="none" {...line} strokeWidth="2.5" stroke={SKY} />
    </g>
    <path d="M14 52h32l-3-26H17Z" fill="#fff" {...line} />
    <path d="M17 26c2-6 24-6 26 0" fill={LAV} {...line} />
    <path d="M43 32c8-2 10 6 4 10l-4 2" fill="none" {...line} />
    <path d="M16 40 6 34" {...line} />
    <path d="M20 46h20" {...line} strokeWidth="2" stroke={CORAL} />
    <path d="M10 56h40" {...line} strokeWidth="2" opacity="0.5" />
  </g>
);

/** an eye that sees the sea red: what is true for the speaker (the colour-blind man's sea) */
const RedSea = ({ on }: P) => (
  <g>
    <path d="M8 22c8-10 40-10 48 0-8 10-40 10-48 0Z" fill="#fff" {...line} />
    <circle cx="32" cy="22" r="6" fill={INK} />
    <g className={a(on, "haru-a-wave")}>
      <path d="M6 44c5-4 9-4 13 0s9 4 13 0 9-4 13 0 9 4 13 0" fill="none" {...line} stroke={CORAL} strokeWidth="3.5" />
    </g>
    <g className={a(on, "haru-a-wave2")}>
      <path d="M6 54c5-4 9-4 13 0s9 4 13 0 9-4 13 0 9 4 13 0" fill="none" {...line} stroke={CORAL} strokeWidth="3.5" />
    </g>
  </g>
);

/** a cup with steam: going out for a drink */
const Cup = ({ on }: P) => (
  <g>
    <g className={a(on, "haru-a-steam")}>
      <path d="M24 14c-3-3 3-5 0-9M33 14c-3-3 3-5 0-9" fill="none" {...line} strokeWidth="2.5" stroke={SKY} />
    </g>
    <path d="M12 22h34v14a17 17 0 0 1-34 0Z" fill="#fff" {...line} />
    <path d="M46 26h3a7 7 0 0 1 0 14h-4" fill="none" {...line} />
    <path d="M16 30h26" {...line} strokeWidth="2" stroke={WOOD} />
    <path d="M8 58h44" {...line} strokeWidth="2" opacity="0.5" />
  </g>
);

/** a smartphone whose screen lights up: a device */
const Phone = ({ on }: P) => (
  <g className={a(on, "haru-a-bob")}>
    <rect x="18" y="6" width="28" height="52" rx="6" fill={NAVY} {...line} />
    <rect x="22" y="13" width="20" height="34" rx="2" fill={SKY} {...line} className={a(on, "haru-a-flicker")} />
    <path d="M26 21h12M26 28h8M26 35h10" {...line} strokeWidth="2" stroke="#fff" />
    <circle cx="32" cy="52" r="2" fill="#fff" />
  </g>
);

/** two arrows swapping an old thing for a new one: replace */
const Swap = ({ on }: P) => (
  <g>
    <rect x="6" y="20" width="18" height="24" rx="4" fill="#cfd6f2" {...line} />
    <rect x="40" y="20" width="18" height="24" rx="4" fill={MINT} {...line} />
    <g className={a(on, "haru-a-slide")}>
      <path d="M22 14h20m-5-5 5 5-5 5" fill="none" {...line} stroke={CORAL} />
    </g>
    <g className={a(on, "haru-a-slide2")}>
      <path d="M42 50H22m5 5-5-5 5-5" fill="none" {...line} stroke={CORAL} />
    </g>
  </g>
);

/** a turning gear: an engine */
const Gear = ({ on }: P) => (
  <g className={a(on, "haru-a-spin")} style={box}>
    <path
      d="M32 8l4 6 7-2 1 7 7 2-2 7 6 4-6 4 2 7-7 2-1 7-7-2-4 6-4-6-7 2-1-7-7-2 2-7-6-4 6-4-2-7 7-2 1-7 7 2Z"
      fill={SUN}
      {...line}
    />
    <circle cx="32" cy="32" r="8" fill="#fff" {...line} />
  </g>
);

/** a small car driving along: a vehicle */
const Car = ({ on }: P) => (
  <g>
    <g className={a(on, "haru-a-bob")}>
      <path d="M8 40v-8l8-12h26l10 12h4v8Z" fill={CORAL} {...line} />
      <path d="M20 22h9v10H14ZM33 22h7l7 10H33Z" fill={SKY} {...line} />
    </g>
    <circle cx="19" cy="42" r="6" fill="#fff" {...line} className={a(on, "haru-a-spin")} style={box} />
    <circle cx="46" cy="42" r="6" fill="#fff" {...line} className={a(on, "haru-a-spin")} style={box} />
    <path d="M4 54h56" {...line} strokeWidth="2" opacity="0.5" />
  </g>
);

/** a blueprint with a pencil drawing the first model: a prototype */
const Blueprint = ({ on }: P) => (
  <g>
    <rect x="6" y="10" width="44" height="40" rx="3" fill={SKY} {...line} />
    <path d="M12 18h32M12 42h32" {...line} strokeWidth="1.5" stroke="#fff" opacity="0.8" />
    <path d="M14 36l6-10h14l6 10Z" fill="none" {...line} stroke="#fff" className={a(on, "haru-a-draw")} />
    <circle cx="20" cy="38" r="3" fill="none" {...line} stroke="#fff" />
    <circle cx="34" cy="38" r="3" fill="none" {...line} stroke="#fff" />
    <g className={a(on, "haru-a-write")}>
      <path d="M44 30l12-12 4 4-12 12-6 2Z" fill={SUN} {...line} />
    </g>
  </g>
);

/** three bars rising with an arrow: something made better than before (improve) */
const Upgrade = ({ on }: P) => (
  <g>
    <rect x="8" y="38" width="12" height="16" rx="2" fill="#cfd6f2" {...line} />
    <rect x="26" y="28" width="12" height="26" rx="2" fill={SKY} {...line} />
    <rect x="44" y="16" width="12" height="38" rx="2" fill={MINT} {...line} className={a(on, "haru-a-pop")} style={box} />
    <g className={a(on, "haru-a-bob")}>
      <path d="M10 26 30 14l8 6 14-12m-8 0h8v8" fill="none" {...line} stroke={CORAL} />
    </g>
  </g>
);

/** a model car on a stand with a "v1" tag: the first version, a prototype */
const Model = ({ on }: P) => (
  <g>
    <g className={a(on, "haru-a-tilt")} style={box}>
      <path d="M10 36v-6l7-9h22l9 9h4v6Z" fill="#fff" {...line} strokeDasharray="4 3" />
      <circle cx="19" cy="38" r="4" fill="#fff" {...line} />
      <circle cx="42" cy="38" r="4" fill="#fff" {...line} />
    </g>
    <path d="M14 48h36M32 44v4" {...line} />
    <path d="M22 52h20" {...line} strokeWidth="4" />
    <g className={a(on, "haru-a-pop")} style={box}>
      <rect x="40" y="6" width="18" height="12" rx="3" fill={SUN} {...line} />
      <path d="M44 10l2 4 2-4M51 10v4" fill="none" {...line} strokeWidth="2" />
    </g>
  </g>
);

/** an engine block with two pistons moving: an engine */
const Engine = ({ on }: P) => (
  <g>
    <rect x="12" y="26" width="40" height="26" rx="4" fill={NAVY} {...line} />
    <path d="M52 34h6v10h-6M12 34H6v10h6" fill="none" {...line} />
    <g className={a(on, "haru-a-bob")}>
      <rect x="18" y="12" width="10" height="16" rx="2" fill={SUN} {...line} />
    </g>
    <g className={a(on, "haru-a-slide")}>
      <rect x="36" y="14" width="10" height="14" rx="2" fill={SUN} {...line} />
    </g>
    <path d="M18 40h28" {...line} stroke="#fff" strokeWidth="2" />
  </g>
);

/** a laptop whose screen breaks with a jagged flash: crash */
const Crash = ({ on }: P) => (
  <g className={a(on, "haru-a-shake")} style={box}>
    <rect x="10" y="12" width="44" height="30" rx="3" fill={NAVY} {...line} />
    <rect x="14" y="16" width="36" height="22" rx="1" fill={SKY} />
    <path d="m34 16-6 9h6l-5 13" fill="none" {...line} stroke={CORAL} strokeWidth="3.5" />
    <path d="M4 48h56l-4-6H8Z" fill="#cfd6f2" {...line} />
  </g>
);

/** a screen stuck on one frame: a still snowflake, a cursor that cannot move, a cross on the mouse: freeze */
const Frozen = ({ on }: P) => (
  <g>
    <rect x="8" y="10" width="48" height="34" rx="4" fill={NAVY} {...line} />
    <rect x="12" y="14" width="40" height="26" rx="2" fill="#e8f4ff" />
    <path d="M26 20v14M20 23l12 8M32 23l-12 8" {...line} stroke={SKY} strokeWidth="3" />
    <g className={a(on, "haru-a-shake")} style={box}>
      <path d="m38 24 0 12 3-3 3 5 2-1-3-5h4Z" fill="#fff" {...line} strokeWidth="2" />
    </g>
    <path d="M24 52h16M32 44v8" {...line} />
  </g>
);

/** a phone with an app icon and a progress bar filling up: install */
const Install = ({ on }: P) => (
  <g>
    <rect x="16" y="4" width="32" height="56" rx="6" fill={NAVY} {...line} />
    <rect x="20" y="10" width="24" height="40" rx="2" fill={SKY} />
    <rect x="25" y="16" width="14" height="14" rx="3" fill={MINT} {...line} strokeWidth="2" />
    <rect x="23" y="38" width="18" height="5" rx="2.5" fill="#fff" {...line} strokeWidth="2" />
    <rect x="23" y="38" width="10" height="5" rx="2.5" fill={CORAL} className={a(on, "haru-a-slide")} />
  </g>
);

/** a cloud with an arrow coming down: download */
const Download = ({ on }: P) => (
  <g>
    <path d="M18 34a10 10 0 0 1 2-20 14 14 0 0 1 26 4 8 8 0 0 1 0 16Z" fill="#fff" {...line} />
    <g className={a(on, "haru-a-bob")}>
      <path d="M32 24v26m-8-8 8 8 8-8" fill="none" {...line} stroke={CORAL} strokeWidth="3.5" />
    </g>
    <path d="M18 58h28" {...line} />
  </g>
);

/** two plugs meeting: connect */
const Plug = ({ on }: P) => (
  <g>
    <g className={a(on, "haru-a-slide")}>
      <rect x="6" y="24" width="18" height="16" rx="4" fill={SUN} {...line} />
      <path d="M24 28h6M24 36h6" {...line} />
    </g>
    <rect x="34" y="24" width="18" height="16" rx="4" fill={MINT} {...line} />
    <path d="M52 32h8M4 32H2" {...line} />
    <circle cx="32" cy="14" r="3" fill={CORAL} className={a(on, "haru-a-pulse")} style={box} />
  </g>
);

/** a battery running low: battery */
const Battery = ({ on }: P) => (
  <g>
    <rect x="8" y="20" width="44" height="24" rx="5" fill="#fff" {...line} />
    <rect x="52" y="27" width="5" height="10" rx="2" fill={INK} />
    <rect x="12" y="24" width="10" height="16" rx="2" fill={CORAL} className={a(on, "haru-a-flicker")} />
  </g>
);

/** a monitor on a stand: screen */
const Monitor = ({ on }: P) => (
  <g>
    <rect x="6" y="10" width="52" height="34" rx="4" fill={NAVY} {...line} />
    <rect x="10" y="14" width="44" height="26" rx="2" fill={SKY} className={a(on, "haru-a-flicker")} />
    <path d="M24 54h16M32 44v10" {...line} />
  </g>
);

/** four bars, the last ones empty: signal */
const Signal = ({ on }: P) => (
  <g>
    <rect x="8" y="42" width="8" height="12" rx="2" fill={MINT} {...line} />
    <rect x="22" y="32" width="8" height="22" rx="2" fill={MINT} {...line} className={a(on, "haru-a-pulse")} style={box} />
    <rect x="36" y="22" width="8" height="32" rx="2" fill="#fff" {...line} />
    <rect x="50" y="10" width="8" height="44" rx="2" fill="#fff" {...line} />
  </g>
);

/** a program window with code brackets: software */
const CodeWindow = ({ on }: P) => (
  <g>
    <rect x="6" y="10" width="52" height="44" rx="5" fill="#fff" {...line} />
    <path d="M6 20h52" {...line} />
    <circle cx="12" cy="15" r="1.6" fill={CORAL} />
    <circle cx="18" cy="15" r="1.6" fill={SUN} />
    <g className={a(on, "haru-a-pop")} style={box}>
      <path d="m24 30-7 7 7 7M40 30l7 7-7 7M35 28l-6 18" fill="none" {...line} stroke={NAVY} />
    </g>
  </g>
);

/** a phone with a badge holding an upward arrow: a new version, an update */
const Refresh = ({ on }: P) => (
  <g>
    <rect x="12" y="8" width="30" height="50" rx="6" fill={NAVY} {...line} />
    <rect x="16" y="14" width="22" height="36" rx="2" fill={SKY} />
    <g className={a(on, "haru-a-pop")} style={box}>
      <circle cx="44" cy="16" r="12" fill={MINT} {...line} />
      <path d="M44 23v-13m-5 5 5-5 5 5" fill="none" {...line} strokeWidth="3" />
    </g>
  </g>
);

/** a light bulb that has gone out (grey, with a small puff): the lights went out */
const BulbOff = ({ on }: P) => (
  <g>
    <path d="M32 8a16 16 0 0 0-9 29c2 2 3 4 3 7h12c0-3 1-5 3-7a16 16 0 0 0-9-29Z" fill="#cfd6f2" {...line} />
    <path d="M26 50h12M28 56h8" {...line} />
    <g className={a(on, "haru-a-steam")}>
      <path d="M48 10c3 2 3 5 0 7M52 4c3 2 3 5 0 7" fill="none" {...line} stroke="#9aa3c7" strokeWidth="2.5" />
    </g>
  </g>
);

/** a cloud with falling drops: the scene of a story (it was raining) */
const Rain = ({ on }: P) => (
  <g>
    <path d="M16 32a10 10 0 0 1 2-20 14 14 0 0 1 26 4 8 8 0 0 1 0 16Z" fill="#cfd6f2" {...line} />
    <g className={a(on, "haru-a-fly")}>
      <path d="M20 40l-3 8M32 40l-3 8M44 40l-3 8M26 50l-3 8M38 50l-3 8" {...line} stroke={SKY} strokeWidth="3.5" />
    </g>
  </g>
);

/** a rocket lifting off: launch */
const Rocket = ({ on }: P) => (
  <g className={a(on, "haru-a-bob")}>
    <path d="M32 4c9 7 12 18 9 32H23C20 22 23 11 32 4Z" fill="#fff" {...line} />
    <circle cx="32" cy="20" r="4.5" fill={SKY} {...line} strokeWidth="2.5" />
    <path d="M23 30l-7 9h8M41 30l7 9h-8" fill={CORAL} {...line} />
    <path d="M27 42c0 6 2 10 5 14 3-4 5-8 5-14" fill={SUN} {...line} className={a(on, "haru-a-flicker")} />
  </g>
);

/** a floppy disk with a tick: save */
const SaveDisk = ({ on }: P) => (
  <g>
    <path d="M10 8h36l8 8v40H10Z" fill={NAVY} {...line} />
    <rect x="18" y="8" width="24" height="14" rx="1" fill="#fff" {...line} strokeWidth="2.5" />
    <rect x="17" y="32" width="30" height="20" rx="2" fill="#fff" {...line} strokeWidth="2.5" />
    <g className={a(on, "haru-a-pop")} style={box}>
      <path d="m24 42 5 5 10-10" fill="none" {...line} stroke={MINT} strokeWidth="3.5" />
    </g>
  </g>
);

/** a window with a red cross: fail */
const FailX = ({ on }: P) => (
  <g>
    <rect x="6" y="10" width="52" height="40" rx="5" fill="#fff" {...line} />
    <path d="M6 20h52" {...line} />
    <g className={a(on, "haru-a-shake")} style={box}>
      <circle cx="32" cy="36" r="10" fill={CORAL} {...line} />
      <path d="m27 31 10 10m0-10-10 10" {...line} stroke="#fff" />
    </g>
  </g>
);

/** a wrench turning: fix */
const Wrench = ({ on }: P) => (
  <g className={a(on, "haru-a-tilt")} style={{ transformOrigin: "32px 32px" }}>
    <path d="M40 8a12 12 0 0 0-11 16L10 43a5 5 0 0 0 7 7l19-19a12 12 0 0 0 16-11l-7 5-6-2-2-6 7-5a12 12 0 0 0-4-4Z" fill={SUN} {...line} />
  </g>
);

/** a bin with its lid lifting: delete */
const Trash = ({ on }: P) => (
  <g>
    <g className={a(on, "haru-a-bob")}>
      <path d="M14 16h36M26 16v-5h12v5" fill="none" {...line} />
    </g>
    <path d="M17 22h30l-3 34H20Z" fill="#cfd6f2" {...line} />
    <path d="M27 30v18M37 30v18" {...line} strokeWidth="2.5" />
  </g>
);

/** a small beetle: a bug in software */
const BugIcon = ({ on }: P) => (
  <g className={a(on, "haru-a-wiggle")} style={box}>
    <path d="M22 26 12 20M42 26l10-6M20 38H8M44 38h12M22 50l-9 6M42 50l9 6" {...line} />
    <ellipse cx="32" cy="40" rx="13" ry="16" fill={CORAL} {...line} />
    <circle cx="32" cy="20" r="7" fill={NAVY} {...line} />
    <path d="M32 26v29" {...line} strokeWidth="2.5" />
  </g>
);

/** stacked screens with a "v2" tag on top: a version */
const Layers = ({ on }: P) => (
  <g>
    <rect x="16" y="30" width="38" height="26" rx="4" fill="#cfd6f2" {...line} />
    <rect x="12" y="20" width="38" height="26" rx="4" fill={SKY} {...line} />
    <g className={a(on, "haru-a-pop")} style={box}>
      <rect x="8" y="8" width="38" height="26" rx="4" fill="#fff" {...line} />
      <path d="m18 16 4 10 4-10M31 18c0-3 6-3 6 0 0 3-6 5-6 8h6" fill="none" {...line} strokeWidth="2.5" />
    </g>
  </g>
);

/** a file copied into a safe box: a backup */
const BackupBox = ({ on }: P) => (
  <g>
    <rect x="8" y="34" width="48" height="22" rx="4" fill={NAVY} {...line} />
    <circle cx="46" cy="45" r="3" fill={MINT} />
    <g className={a(on, "haru-a-bob")}>
      <path d="M20 6h16l8 8v16H20Z" fill="#fff" {...line} />
      <path d="M36 6v8h8" fill="none" {...line} />
      <path d="M32 18v12m-4-4 4 4 4-4" fill="none" {...line} stroke={CORAL} strokeWidth="2.5" />
    </g>
  </g>
);

/** a phone with a sparkle next to it: a feature */
const Sparkle = ({ on }: P) => (
  <g>
    <rect x="10" y="8" width="28" height="50" rx="6" fill={NAVY} {...line} />
    <rect x="14" y="14" width="20" height="36" rx="2" fill={SKY} />
    <g className={a(on, "haru-a-pop")} style={box}>
      <path d="M48 12l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill={SUN} {...line} strokeWidth="2.5" />
    </g>
  </g>
);

/** a document with a folded corner: a file */
const Doc = ({ on }: P) => (
  <g className={a(on, "haru-a-bob")}>
    <path d="M14 4h26l12 12v44H14Z" fill="#fff" {...line} />
    <path d="M40 4v12h12" fill="none" {...line} />
    <path d="M22 28h22M22 36h22M22 44h14" {...line} strokeWidth="2.5" stroke={NAVY} />
  </g>
);

/** three dots joined, one sending to two: share */
const ShareNodes = ({ on }: P) => (
  <g>
    <path d="M20 32 44 18M20 32l24 14" {...line} />
    <circle cx="18" cy="32" r="8" fill={SUN} {...line} />
    <g className={a(on, "haru-a-pop")} style={box}>
      <circle cx="46" cy="16" r="8" fill={MINT} {...line} />
    </g>
    <g className={a(on, "haru-a-pop2")} style={box}>
      <circle cx="46" cy="48" r="8" fill={SKY} {...line} />
    </g>
  </g>
);

/** a stack of disks: store */
const Database = ({ on }: P) => (
  <g>
    <path d="M14 14v36c0 4 8 7 18 7s18-3 18-7V14" fill={NAVY} {...line} />
    <ellipse cx="32" cy="14" rx="18" ry="7" fill={SKY} {...line} />
    <path d="M14 26c0 4 8 7 18 7s18-3 18-7M14 38c0 4 8 7 18 7s18-3 18-7" fill="none" {...line} stroke="#fff" strokeWidth="2" />
    <circle cx="42" cy="44" r="2" fill={MINT} className={a(on, "haru-a-flicker")} />
  </g>
);

/** a key turning in a door, which swings open: access */
const LockKey = ({ on }: P) => (
  <g>
    <rect x="30" y="6" width="26" height="52" rx="3" fill={WOOD} {...line} />
    <path d="M30 6 18 12v40l12 6" fill={SKY} {...line} className={a(on, "haru-a-tilt")} style={{ transformOrigin: "30px 32px" }} />
    <g className={a(on, "haru-a-slide")}>
      <circle cx="10" cy="32" r="6" fill={SUN} {...line} />
      <path d="M16 32h12M24 32v5M28 32v4" {...line} />
    </g>
  </g>
);

/** a cloud with an arrow going up: upload */
const Upload = ({ on }: P) => (
  <g>
    <path d="M18 34a10 10 0 0 1 2-20 14 14 0 0 1 26 4 8 8 0 0 1 0 16Z" fill="#fff" {...line} />
    <g className={a(on, "haru-a-bob")}>
      <path d="M32 56V28m-8 8 8-8 8 8" fill="none" {...line} stroke={MINT} strokeWidth="3.5" />
    </g>
  </g>
);

/** a browser window with tabs and a page that scrolls: browse */
const BrowserWin = ({ on }: P) => (
  <g>
    <rect x="6" y="8" width="52" height="46" rx="5" fill="#fff" {...line} />
    <path d="M6 18h52" {...line} />
    <rect x="12" y="11" width="12" height="5" rx="2" fill={SKY} />
    <g className={a(on, "haru-a-slide")}>
      <path d="M14 26h28M14 33h22M14 40h26M14 47h18" {...line} strokeWidth="2.5" stroke={NAVY} />
    </g>
    <rect x="50" y="24" width="4" height="12" rx="2" fill={CORAL} />
  </g>
);

/** a profile card: an account */
const AccountCard = ({ on }: P) => (
  <g>
    <rect x="6" y="12" width="52" height="40" rx="6" fill="#fff" {...line} />
    <circle cx="22" cy="28" r="6" fill={SUN} {...line} />
    <path d="M12 44c2-6 18-6 20 0" fill={SUN} {...line} />
    <g className={a(on, "haru-a-pop")} style={box}>
      <path d="M38 26h14M38 34h10M38 42h12" {...line} strokeWidth="2.5" stroke={NAVY} />
    </g>
  </g>
);

/** a field of hidden characters with a padlock: a password */
const PassLock = ({ on }: P) => (
  <g>
    <rect x="4" y="22" width="56" height="20" rx="6" fill="#fff" {...line} />
    <g className={a(on, "haru-a-pulse")} style={box}>
      {[14, 24, 34, 44].map((x) => <circle key={x} cx={x} cy="32" r="3" fill={INK} />)}
    </g>
    <path d="M26 16v-4a6 6 0 0 1 12 0v4" fill="none" {...line} />
    <rect x="22" y="14" width="20" height="8" rx="2" fill={SUN} {...line} strokeWidth="2.5" />
  </g>
);

/** a phone whose storage bar is almost full, with a warning dot: storage */
const StorageBar = ({ on }: P) => (
  <g>
    <rect x="16" y="4" width="32" height="56" rx="6" fill={NAVY} {...line} />
    <rect x="20" y="10" width="24" height="40" rx="2" fill="#fff" />
    <path d="M24 18h16M24 24h12" {...line} strokeWidth="2" stroke="#9aa3c7" />
    <rect x="23" y="34" width="18" height="7" rx="3.5" fill="#fff" {...line} strokeWidth="2" />
    <rect x="23" y="34" width="15" height="7" rx="3.5" fill={CORAL} className={a(on, "haru-a-slide")} />
    <circle cx="44" cy="8" r="5" fill={CORAL} {...line} strokeWidth="2" className={a(on, "haru-a-pulse")} style={box} />
  </g>
);

/** a person using a phone: a user */
const UserIcon = ({ on }: P) => (
  <g>
    <circle cx="26" cy="16" r="9" fill={SUN} {...line} />
    <path d="M10 56c0-14 7-22 16-22s16 8 16 22Z" fill={SKY} {...line} />
    <g className={a(on, "haru-a-bob")}>
      <rect x="40" y="30" width="14" height="22" rx="3" fill={NAVY} {...line} />
    </g>
  </g>
);

/** a shield with a closed eye: privacy */
const PrivacyEye = ({ on }: P) => (
  <g>
    <path d="M32 4 52 12v16c0 14-9 24-20 30C21 52 12 42 12 28V12Z" fill={MINT} {...line} />
    <g className={a(on, "haru-a-pulse")} style={box}>
      <path d="M22 30c6 6 14 6 20 0" fill="none" {...line} />
      <path d="M26 34l-2 4M32 36v4M38 34l2 4" {...line} strokeWidth="2.5" />
    </g>
  </g>
);


// ---------------------------------------------------------------- Week 2 · Day 5: change and technology
/** an old oak through the seasons: endure */
const Oak = ({ on }: P) => (
  <g>
    <path d="M28 58V36M36 58V36" {...line} />
    <path d="M26 58h12" {...line} />
    <g className={a(on, "haru-a-pulse")} style={box}>
      <circle cx="32" cy="22" r="16" fill={MINT} {...line} />
      <circle cx="22" cy="28" r="9" fill={MINT} {...line} />
      <circle cx="42" cy="28" r="9" fill={MINT} {...line} />
    </g>
  </g>
);

/** a calm face breathing slowly: remain calm */
const CalmFace = ({ on }: P) => (
  <g className={a(on, "haru-a-pulse")} style={box}>
    <circle cx="32" cy="32" r="22" fill={SKY} {...line} />
    <path d="M21 29q4-3 8 0M35 29q4-3 8 0" fill="none" {...line} />
    <path d="M25 40q7 4 14 0" fill="none" {...line} />
  </g>
);

/** an arrow bending to a new direction: a shift */
const ShiftArrow = ({ on }: P) => (
  <g>
    <path d="M8 46h20" {...line} stroke={NAVY} />
    <g className={a(on, "haru-a-tilt")} style={{ transformOrigin: "28px 46px" }}>
      <path d="M28 46q10 0 18-18" fill="none" {...line} stroke={CORAL} strokeWidth="4" />
      <path d="M40 26l7 1 1 7" fill="none" {...line} stroke={CORAL} strokeWidth="4" />
    </g>
  </g>
);

/** a caterpillar and the butterfly it becomes: transform */
const Butterfly = ({ on }: P) => (
  <g>
    <g opacity="0.5">
      <circle cx="8" cy="52" r="3.5" fill={MINT} {...line} strokeWidth="2" />
      <circle cx="15" cy="52" r="3.5" fill={MINT} {...line} strokeWidth="2" />
      <circle cx="22" cy="52" r="3.5" fill={MINT} {...line} strokeWidth="2" />
    </g>
    <g className={a(on, "haru-a-fly")} style={box}>
      <path d="M40 14v28" {...line} />
      <path d="M40 22C30 8 18 14 24 26c3 5 10 4 16-2Z" fill={CORAL} {...line} />
      <path d="M40 22c10-14 22-8 16 4-3 5-10 4-16-2Z" fill={SUN} {...line} />
      <path d="M40 30c-8 4-10 12-4 14 3 1 4-4 4-8ZM40 30c8 4 10 12 4 14-3 1-4-4-4-8Z" fill={LAV} {...line} />
    </g>
  </g>
);

/** a slider whose knob moves a little: adjust */
const Slider = ({ on }: P) => (
  <g>
    <path d="M8 22h48M8 42h48" {...line} stroke={NAVY} />
    <g className={a(on, "haru-a-slide")} style={box}>
      <circle cx="24" cy="22" r="7" fill={SUN} {...line} />
    </g>
    <g className={a(on, "haru-a-slide2")} style={box}>
      <circle cx="40" cy="42" r="7" fill={MINT} {...line} />
    </g>
  </g>
);

/** a funhouse mirror stretching a figure: distort */
const WarpMirror = ({ on }: P) => (
  <g>
    <path d="M18 4h28c-6 14 6 26 0 40s6 10 0 14H18c6-6-6-12 0-26s-6-20 0-28Z" fill={LAV} {...line} />
    <g className={a(on, "haru-a-wave")}>
      <ellipse cx="32" cy="18" rx="5" ry="8" fill={SUN} {...line} strokeWidth="2.5" />
      <path d="M32 26c-8 10 8 16 0 28" fill="none" {...line} strokeWidth="2.5" />
    </g>
  </g>
);

/** three shapes, each bigger than the last: evolve into */
const EvolveSteps = ({ on }: P) => (
  <g>
    <rect x="4" y="40" width="10" height="16" rx="2" fill={NAVY} {...line} />
    <path d="M16 46h4" {...line} />
    <rect x="22" y="30" width="13" height="26" rx="3" fill={SKY} {...line} />
    <path d="M37 42h4" {...line} />
    <g className={a(on, "haru-a-pop")} style={box}>
      <rect x="43" y="14" width="17" height="42" rx="4" fill={MINT} {...line} />
    </g>
  </g>
);

/** a sprout growing into a young tree: mature */
const SproutTree = ({ on }: P) => (
  <g>
    <path d="M10 58h44" {...line} />
    <path d="M16 58v-8M16 50q-6-2-6-8 6 0 6 8M16 50q6-2 6-8-6 0-6 8" fill={MINT} {...line} strokeWidth="2.5" />
    <g className={a(on, "haru-a-pop")} style={box}>
      <path d="M42 58V34" {...line} />
      <circle cx="42" cy="24" r="13" fill={MINT} {...line} />
    </g>
  </g>
);

/** a sun sinking behind a storm cloud: deteriorate */
const CloudDown = ({ on }: P) => (
  <g>
    <circle cx="20" cy="18" r="9" fill={SUN} {...line} />
    <path d="M18 44h30a9 9 0 0 0 0-18 13 13 0 0 0-25 3 8 8 0 0 0-5 15Z" fill="#c9d2e3" {...line} />
    <g className={a(on, "haru-a-bob")}>
      <path d="M50 46v12M45 53l5 5 5-5" fill="none" {...line} stroke={CORAL} strokeWidth="3.5" />
    </g>
  </g>
);

/** a leaf going brown at the edges: decay */
const LeafDecay = ({ on }: P) => (
  <g className={a(on, "haru-a-shake")} style={box}>
    <path d="M10 54C10 26 26 10 54 10c0 28-16 44-44 44Z" fill={WOOD} {...line} />
    <path d="M10 54 44 20" {...line} />
    <circle cx="38" cy="36" r="3" fill="#a0703a" />
    <circle cx="26" cy="26" r="2.5" fill="#a0703a" />
    <circle cx="46" cy="24" r="2" fill="#a0703a" />
  </g>
);

/** a substitution board: one player in, one out */
const SubBoard = ({ on }: P) => (
  <g>
    <rect x="8" y="10" width="48" height="30" rx="4" fill={NAVY} {...line} />
    <path d="M32 40v16M24 58h16" {...line} />
    <g className={a(on, "haru-a-bob")}>
      <path d="M16 20h12M24 16l4 4-4 4" fill="none" {...line} stroke={MINT} strokeWidth="3.5" />
    </g>
    <g className={a(on, "haru-a-away")}>
      <path d="M48 32H36M40 28l-4 4 4 4" fill="none" {...line} stroke={CORAL} strokeWidth="3.5" />
    </g>
  </g>
);

/** a row of identical houses: uniform */
const SameHouses = ({ on }: P) => (
  <g className={a(on, "haru-a-bob")}>
    {[4, 24, 44].map((x) => (
      <g key={x}>
        <path d={`M${x} 34l8-10 8 10v20H${x}Z`} fill={SKY} {...line} strokeWidth="2.5" />
        <rect x={x + 6} y="44" width="4" height="10" fill={NAVY} />
      </g>
    ))}
  </g>
);

/** an anchor holding still: conservative */
const Anchor = ({ on }: P) => (
  <g className={a(on, "haru-a-shake")} style={{ transformOrigin: "32px 10px" }}>
    <circle cx="32" cy="12" r="5" fill="none" {...line} />
    <path d="M32 17v38M22 26h20" {...line} />
    <path d="M12 40c2 10 10 15 20 15s18-5 20-15" fill="none" {...line} />
    <path d="M8 42l4-4 4 4M48 42l4-4 4 4" fill="none" {...line} />
  </g>
);

/** roots under the ground: radical, to the root */
const Root = ({ on }: P) => (
  <g>
    <path d="M4 24h56" {...line} stroke={WOOD} />
    <path d="M32 8v16" {...line} />
    <path d="M26 12q6-6 6 0M38 12q-6-6-6 0" fill={MINT} {...line} strokeWidth="2.5" />
    <path pathLength={1} d="M32 24v32M32 34l-12 10M32 40l12 12M32 30l10 6M20 44l-6 10" fill="none" {...line} stroke="#a0703a" className={a(on, "haru-a-draw")} />
  </g>
);

/** a seed with the plant it may become, drawn in dots: potential */
const Seed = ({ on }: P) => (
  <g>
    <path d="M6 56h52" {...line} />
    <ellipse cx="32" cy="50" rx="8" ry="5" fill={WOOD} {...line} />
    <g className={a(on, "haru-a-wave")}>
      <path d="M32 44V16M32 26q-12-2-12-12 12 0 12 12M32 22q12-2 12-12-12 0-12 12" fill="none" {...line} strokeDasharray="3 4" />
    </g>
  </g>
);

/** a stone axe: primitive */
const StoneTool = ({ on }: P) => (
  <g className={a(on, "haru-a-hit")} style={{ transformOrigin: "18px 54px" }}>
    <path d="M18 56 40 14" {...line} stroke={WOOD} strokeWidth="5" />
    <path d="M34 8c10-2 20 4 20 12s-10 10-18 6Z" fill="#b8b8c8" {...line} />
  </g>
);

/** a water drop: a natural resource */
const Drop = ({ on }: P) => (
  <g className={a(on, "haru-a-bob")}>
    <path d="M32 6C24 20 14 30 14 40a18 18 0 0 0 36 0c0-10-10-20-18-34Z" fill={SKY} {...line} />
    <path d="M24 42a8 8 0 0 0 8 8" fill="none" {...line} stroke="#fff" />
  </g>
);

/** a games console controller: console */
const Gamepad = ({ on }: P) => (
  <g className={a(on, "haru-a-wiggle")} style={box}>
    <path d="M14 22h36c8 0 12 12 10 22-1 6-8 8-12 2l-4-6H20l-4 6c-4 6-11 4-12-2-2-10 2-22 10-22Z" fill={NAVY} {...line} />
    <path d="M18 32h8M22 28v8" {...line} stroke="#fff" />
    <circle cx="42" cy="30" r="2.5" fill={SUN} />
    <circle cx="48" cy="34" r="2.5" fill={CORAL} />
  </g>
);

/** a chisel shaping wood: craft */
const Chisel = ({ on }: P) => (
  <g>
    <path d="M6 52h40l8-10H14Z" fill={WOOD} {...line} />
    <g className={a(on, "haru-a-write")} style={box}>
      <path d="M44 6 30 34" {...line} stroke={NAVY} strokeWidth="6" />
      <path d="M30 34l-3 8 6-5Z" fill="#b8b8c8" {...line} strokeWidth="2" />
    </g>
  </g>
);

export const WORD_ICONS: Record<string, (p: P) => ReactNode> = {
  scales: Scales, magnifier: Magnifier, dizzy: Dizzy, ruler: Ruler, gavel: Gavel, mirror: Mirror, crossroads: Crossroads,
  paradox: Paradox, bolt: Bolt, dice: Dice, check_bubble: CheckBubble, grasp: Grasp, ripples: Ripples, ear: Ear, qmark: Qmark,
  split: Split, crystal: Crystal, dotted_check: DottedCheck, shield: Shield, roadmap: Roadmap, coin: Coin, discuss: Discuss,
  pencil_sheet: PencilSheet, clock: Clock, mock_paper: MockPaper, checklist: Checklist, book: Book, copy: Copy, lamp: Lamp,
  cap: Cap, plus_heart: PlusHeart, board: Board, star: Star,
  basket: Basket, piano: Piano, runner: Runner, ball: Ball, kettle: Kettle, red_sea: RedSea, cup: Cup, phone: Phone, swap: Swap, gear: Gear, car: Car, blueprint: Blueprint, upgrade: Upgrade, model: Model, engine_block: Engine,
  crash: Crash, frozen: Frozen, install: Install, download: Download, plug: Plug, battery: Battery, monitor: Monitor, signal: Signal,
  code_window: CodeWindow, refresh: Refresh, rain: Rain, bulb_off: BulbOff,
  rocket: Rocket, save_disk: SaveDisk, fail_x: FailX, wrench: Wrench, trash: Trash, bug: BugIcon, layers: Layers, backup_box: BackupBox,
  sparkle: Sparkle, doc: Doc,
  share_nodes: ShareNodes, database: Database, lock_key: LockKey, upload: Upload, browser_win: BrowserWin, account_card: AccountCard,
  pass_lock: PassLock, storage_bar: StorageBar, user_icon: UserIcon, privacy_eye: PrivacyEye,
  oak: Oak, calm_face: CalmFace, shift_arrow: ShiftArrow, butterfly: Butterfly, slider: Slider, warp_mirror: WarpMirror,
  evolve_steps: EvolveSteps, sprout_tree: SproutTree, cloud_down: CloudDown, leaf_decay: LeafDecay, sub_board: SubBoard,
  same_houses: SameHouses, anchor: Anchor, root: Root, seed: Seed, stone_tool: StoneTool, drop: Drop, gamepad: Gamepad, chisel: Chisel,
};

/** The picture that shows a Day 7 word on its own slide (a word not listed keeps its usual picture). */
export const WORD_PICTURE: Record<string, string> = {
  // Day 3: results of study
  achieve: "star", reach: "roadmap", results: "checklist", degree: "cap", certificate: "mock_paper", measure: "ruler",
  recognise: "eye", "primary school": "board", "secondary school": "book",
  assess: "scales", assume: "dotted_check", presume: "dotted_check", speculate: "crystal", estimate: "ruler", deduce: "magnifier",
  justify: "shield", reflect: "mirror", discriminate: "split", baffle: "dizzy",
  grasp: "grasp", plausible: "check_bubble", gather: "ear", reckon: "qmark", suppose: "qmark", ponder: "ripples",
  contemplate: "eye", deliberate: "gavel",
  notion: "bulb", query: "qmark", dilemma: "crossroads", hunch: "bolt", intuition: "eye", guesswork: "dice", genius: "bulb",
  faith: "heart", paradox: "paradox",
  "special needs": "plus_heart", conscientious: "checklist", cram: "clock", "mock exam": "mock_paper", knowledgeable: "book",
  curriculum: "roadmap", "give lessons in": "board", tuition: "coin", seminar: "discuss", tutorial: "pencil_sheet",
  plagiarise: "copy", "self-study": "lamp", graduate: "cap",
  // Day 4: study and work, in pairs
  study: "book", revise: "repeat", test: "pencil_sheet", exam: "mock_paper", classmate: "board",
  colleague: "suitcase", task: "checklist", effort: "runner", qualifications: "cap", qualities: "heart",
  // Week 2 · Day 1: technology words
  invent: "bulb", invention: "lamp", design: "blueprint", develop: "trend", improve: "upgrade", replace: "swap",
  device: "phone", engine: "engine_block", vehicle: "car", prototype: "model",
  // Week 2 · Day 2: when technology goes wrong
  crash: "crash", freeze: "frozen", install: "install", download: "download", connect: "plug",
  battery: "battery", screen: "monitor", signal: "signal", software: "code_window", update: "refresh",
  // Week 2 · Day 3: the life of a product
  launch: "rocket", save: "save_disk", fail: "fail_x", fix: "wrench", delete: "trash",
  bug: "bug", version: "layers", backup: "backup_box", feature: "sparkle", file: "doc",
  // Week 2 · Day 4: everyday life online
  share: "share_nodes", store: "database", access: "lock_key", upload: "upload", browse: "browser_win",
  account: "account_card", password: "pass_lock", storage: "storage_bar", user: "user_icon", privacy: "privacy_eye",
  // Week 2 · Day 5: change and technology
  endure: "oak", last: "hourglass", maintain: "scales", remain: "calm_face", sustain: "trend", persist: "repeat",
  shift: "shift_arrow", modify: "gear", transform: "butterfly", reform: "gavel", adjust: "slider", distort: "warp_mirror",
  evolve: "evolve_steps", progress: "roadmap", mature: "sprout_tree", deteriorate: "cloud_down", decay: "leaf_decay",
  substitute: "sub_board", switch: "swap",
  radical: "root", dynamic: "bolt", uniform: "same_houses", conservative: "anchor", novel: "sparkle", influence: "ripples",
  innovation: "bulb", potential: "seed",
  primitive: "stone_tool", technique: "blueprint", resource: "drop", breakthrough: "rocket", network: "share_nodes", data: "database",
  console: "gamepad", craft: "chisel",
  "make progress": "roadmap", "have an influence on": "ripples", "natural resource": "drop",
  // Week 2 Day 6: the words of the steam car passage (prototype is already a model)
  inherit: "root", shortcoming: "fail_x", "phase out": "slider", rekindle: "lamp", comprise: "layers", feat: "star", accelerate: "rocket",
  investment: "coin", enhancement: "upgrade", deposit: "account_card", glitch: "bug", viable: "check_bubble", emission: "kettle", fold: "fail",
  maintenance: "wrench",
  // Week 2 Day 7: the words of The Luddites
  automation: "gear", textile: "layers", threaten: "shield", repetitive: "repeat", leisure: "suitcase", unemployment: "fail_x",
  retire: "clock", productivity: "trend", qualification: "cap", census: "checklist", lifespan: "hourglass", redundant: "trash",
  // Week 3 Day 1: work words of the future simple
  apply: "doc", hire: "user_icon", earn: "coin", promote: "upgrade", resign: "shift_arrow",
  career: "roadmap", salary: "coin", interview: "discuss", employer: "account_card", deadline: "clock",
  // Week 3 Day 2: offers, requests and meetings
  arrange: "slider", cancel: "fail_x", remind: "thought", deliver: "suitcase", sign: "pencil_sheet",
  schedule: "calendar", document: "doc", request: "qmark", contract: "gavel", agenda: "checklist",
  // Week 3 Day 3: appointments and the workplace
  book: "calendar", confirm: "check_bubble", attend: "discuss", commute: "car", negotiate: "scales",
  reservation: "steak", conference: "board", overtime: "clock", branch: "share_nodes", receptionist: "user_icon",
  // Week 3 Day 4: projects and targets
  complete: "check_bubble", submit: "upload", expand: "share_nodes", manage: "user_icon", train: "board",
  project: "roadmap", target: "star", quarter: "calendar", milestone: "roadmap", trainee: "cap",
  // Week 3 Day 5: time and work
  temporary: "hourglass", permanent: "house", frequency: "repeat",
  provisional: "doc", "long-standing": "house", obsolete: "fail_x", overdue: "clock", expire: "calendar",
  timely: "check_bubble", punctual: "clock", "on time": "clock", "in time": "car", prompt: "upload",
  simultaneous: "repeat", instantaneous: "rocket", subsequent: "roadmap", era: "hourglass", period: "calendar",
  span: "hourglass", phase: "roadmap", annual: "calendar", elapse: "hourglass", chronological: "checklist",
  "multinational corporation": "share_nodes", "marketing campaign": "upgrade", consultant: "discuss",
  "senior executive": "user_icon", effective: "check_bubble", efficient: "gear", "make someone redundant": "fail_x",
  "on leave": "suitcase", strike: "angry", headhunt: "star",
  // Week 3 Day 6: Living with artificial intelligence
  accomplishment: "star", restriction: "lock_key", tackle: "wrench", coexistence: "same_houses", specify: "checklist", align: "ruler",
  amplify: "signal", steer: "roadmap", autonomy: "user_icon", sacrifice: "scales", "take for granted": "drop", "far-fetched": "qmark",
  input: "discuss", deprive: "trash", "set aside": "backup_box", "self-interest": "coin",
  // Week 3 Day 7: Working at Milo's Restaurants
  provide: "basket", vacancy: "board", reputation: "star", requirement: "checklist", reference: "doc", employee: "user_icon",
  demanding: "battery", supervisor: "magnifier", responsibility: "shield", portion: "cup", procedure: "roadmap", stock: "backup_box",
  delivery: "car", straightforward: "ruler",
  // Week 4 Day 1: a and an (travel words)
  board: "upload", delay: "clock", rent: "coin", overtake: "shift_arrow",
  passenger: "user_icon", journey: "roadmap", fare: "coin", airport: "rocket",
  // Week 4 Day 2: the (roads and harbours)
  park: "car", brake: "crash", queue: "checklist", transport: "backup_box", navigate: "roadmap",
  ferry: "anchor", platform: "ruler", motorway: "roadmap", port: "anchor", coast: "drop",
  // Week 4 Day 3: no article (traffic and the environment)
  traffic: "car", luggage: "backup_box", fuel: "drop", congestion: "crash", petrol: "drop",
  cycle: "runner", emit: "cloud_down", pollute: "leaf_decay", invest: "coin", reduce: "trend",
  // Week 4 Day 4: countable and uncountable nouns (transport policy)
  infrastructure: "roadmap", accommodation: "same_houses", freight: "backup_box", equipment: "wrench", safety: "shield",
  regulate: "scales", curb: "lock_key", restrict: "lock_key", upgrade: "trend",
  // Week 4 Day 5: movement and transport (accelerate and commute already have a picture)
  grab: "bolt", creep: "privacy_eye", stride: "runner", slip: "crash", wander: "roadmap",
  approach: "shift_arrow", ascend: "trend", descend: "cloud_down",
  destination: "suitcase", route: "roadmap", migrate: "butterfly", legroom: "ruler", pedestrian: "runner", cargo: "anchor",
  "take into consideration": "scales", "strike a balance": "scales", "cross your mind": "thought", "figure out": "magnifier", "come up with": "bulb",
};
