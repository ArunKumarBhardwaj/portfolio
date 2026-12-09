import { useEffect, useRef, useState } from "react";

/**
 * A little interactive Arun, drawn and animated entirely in code.
 * Idles (breathes, blinks, glances around), follows the pointer with
 * head and eyes, and waves when clicked or activated from the keyboard.
 */

const SKIN = "#e8b48a";
const SKIN_SHADE = "#d39a6f";
const BEARD = "var(--me-beard)";
const HAIR = "var(--me-hair)";
const HOODIE = "#2f3b5e";
const HOODIE_SHADE = "#252f4c";
const FRAME = "#151515";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function LittleMe() {
  const svgRef = useRef<SVGSVGElement>(null);
  const bodyRef = useRef<SVGGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const leftEyeRef = useRef<SVGCircleElement>(null);
  const rightEyeRef = useRef<SVGCircleElement>(null);
  const browsRef = useRef<SVGGElement>(null);
  const armRef = useRef<SVGGElement>(null);
  const mouthRef = useRef<SVGPathElement>(null);
  const wavingUntil = useRef(0);
  const hopRequested = useRef(false);
  const hiTimer = useRef<number | undefined>(undefined);
  const [hi, setHi] = useState(false);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Look target in [-1, 1]; current values ease towards it.
    const target = { x: 0, y: 0 };
    const look = { x: 0, y: 0 };
    let lastPointer = 0;
    let nextGlance = performance.now() + 2500;
    let nextBlink = performance.now() + 1800;
    let blinkStart = -1;
    let jump = 0; // jump velocity / offset
    let jumpY = 0;
    let arm = 0; // 0 = down, 1 = raised
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.42;
      target.x = clamp((e.clientX - cx) / (window.innerWidth * 0.35), -1, 1);
      target.y = clamp((e.clientY - cy) / (window.innerHeight * 0.45), -1, 1);
      lastPointer = performance.now();
    };

    const tick = (t: number) => {
      // Idle glances when the pointer has been still for a while.
      if (t - lastPointer > 3000 && t > nextGlance) {
        target.x = Math.random() * 1.6 - 0.8;
        target.y = Math.random() * 0.8 - 0.4;
        nextGlance = t + 1800 + Math.random() * 2600;
      }
      look.x += (target.x - look.x) * 0.08;
      look.y += (target.y - look.y) * 0.08;

      // Blink: 140ms close/open, every 2.5–5.5s, sometimes twice.
      if (blinkStart < 0 && t > nextBlink) {
        blinkStart = t;
        nextBlink = t + 2500 + Math.random() * 3000;
        if (Math.random() < 0.2) nextBlink = t + 260;
      }
      let lid = 1;
      if (blinkStart >= 0) {
        const p = (t - blinkStart) / 140;
        if (p >= 1) blinkStart = -1;
        else lid = Math.abs(1 - 2 * p) * 0.9 + 0.1;
      }

      // Wave: raise the arm, swing it, lower it.
      const waving = t < wavingUntil.current;
      arm += ((waving ? 1 : 0) - arm) * 0.14;
      const swing = waving ? Math.sin(t / 95) * 16 : 0;

      // Spring for the little hop.
      if (hopRequested.current) {
        hopRequested.current = false;
        jump = -3.2;
      }
      jump += -jumpY * 0.18;
      jump *= 0.78;
      jumpY += jump;

      const breathe = Math.sin(t / 650) * 0.7;
      const tilt = look.x * 7;

      bodyRef.current?.setAttribute("transform", `translate(0 ${(breathe * 0.5 + jumpY).toFixed(2)})`);
      headRef.current?.setAttribute(
        "transform",
        `translate(${(look.x * 2.4).toFixed(2)} ${(look.y * 1.6 + breathe).toFixed(2)}) rotate(${tilt.toFixed(2)} 60 78)`,
      );
      eyesRef.current?.setAttribute(
        "transform",
        `translate(${(look.x * 2.6).toFixed(2)} ${(look.y * 1.8).toFixed(2)})`,
      );
      for (const [el, cx] of [
        [leftEyeRef.current, 49],
        [rightEyeRef.current, 71],
      ] as const) {
        el?.setAttribute("transform", `translate(${cx} 50) scale(1 ${lid.toFixed(2)}) translate(${-cx} -50)`);
      }
      browsRef.current?.setAttribute("transform", `translate(0 ${(-arm * 1.6 + look.y * 0.6).toFixed(2)})`);
      mouthRef.current?.setAttribute(
        "d",
        arm > 0.3
          ? "M51 67 C54 75 66 75 69 67 Z" // big grin while waving
          : "M52 68 C56 72.5 64 72.5 68 68 Z",
      );
      armRef.current?.setAttribute(
        "transform",
        `translate(0 ${((1 - arm) * 46).toFixed(2)}) rotate(${(swing * arm).toFixed(2)} 94 112)`,
      );

      raf = requestAnimationFrame(tick);
    };

    if (reduce) {
      // Draw the resting pose once, no motion.
      armRef.current?.setAttribute("transform", "translate(0 46)");
      return;
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const wave = () => {
    wavingUntil.current = performance.now() + 1500;
    hopRequested.current = true;
    setHi(true);
    window.clearTimeout(hiTimer.current);
    hiTimer.current = window.setTimeout(() => setHi(false), 1800);
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={wave}
        aria-label="Say hi to Arun"
        className="block cursor-pointer rounded-2xl outline-offset-4 [-webkit-tap-highlight-color:transparent]"
      >
        <svg
          ref={svgRef}
          viewBox="0 0 120 128"
          className="me-svg block h-auto w-[72px] overflow-visible sm:w-[96px] [@media(max-height:620px)]:w-[60px]"
          aria-hidden="true"
        >
          {/* soft ground shadow */}
          <ellipse cx="60" cy="126" rx="40" ry="2.5" fill="var(--rule)" />

          <g ref={bodyRef}>
            {/* waving arm sits behind the shoulders, hidden below the frame until raised */}
            <clipPath id="me-frame">
              <rect x="-20" y="-40" width="160" height="167" />
            </clipPath>
            <g clipPath="url(#me-frame)">
            <g ref={armRef} transform="translate(0 46)">
              <path d="M90 124 L101 88" stroke={HOODIE} strokeWidth="13" strokeLinecap="round" />
              <circle cx="102" cy="82" r="6.5" fill={SKIN} />
              <path d="M97.5 78 l-1.5 -5 M101 76.5 l-.4 -5.5 M104.5 77 l1 -5" stroke={SKIN} strokeWidth="3" strokeLinecap="round" />
            </g>
            </g>

            {/* hoodie */}
            <path d="M8 128 C10 106 27 95 46 93 L74 93 C93 95 110 106 112 128 Z" fill={HOODIE} />
            <path d="M41 93 C45 106 75 106 79 93 C72 100 48 100 41 93 Z" fill={HOODIE_SHADE} />
            <path d="M52 101 L50.5 116 M68 101 L69.5 116" stroke="#e9e9e6" strokeWidth="2" strokeLinecap="round" />
            {/* neck */}
            <rect x="52" y="74" width="16" height="22" rx="5" fill={SKIN_SHADE} />
            {/* headphones resting on the neck */}
            <path d="M37 86 C38 101 82 101 83 86" stroke="#4b5260" strokeWidth="3.5" fill="none" />
            <rect x="30" y="79" width="11" height="15" rx="4.5" fill="#363b45" />
            <rect x="79" y="79" width="11" height="15" rx="4.5" fill="#363b45" />
            <rect x="33" y="82" width="5" height="9" rx="2" fill="#5b6270" />
            <rect x="82" y="82" width="5" height="9" rx="2" fill="#5b6270" />

            <g ref={headRef}>
              {/* ears */}
              <ellipse cx="35.5" cy="54" rx="4.5" ry="6.5" fill={SKIN_SHADE} />
              <ellipse cx="84.5" cy="54" rx="4.5" ry="6.5" fill={SKIN_SHADE} />
              {/* face */}
              <ellipse cx="60" cy="52" rx="25" ry="28" fill={SKIN} />
              {/* beard and moustache */}
              <path d="M35 51 C34 75 47 82 60 82 C73 82 86 75 85 51 C83 64 76 70.5 60 70.5 C44 70.5 37 64 35 51 Z" fill={BEARD} />
              <path d="M49.5 64.5 C53.5 61 58 62 60 63.4 C62 62 66.5 61 70.5 64.5 C66 66 54 66 49.5 64.5 Z" fill={BEARD} />
              <path ref={mouthRef} d="M52 68 C56 72.5 64 72.5 68 68 Z" fill="#fff" stroke="#6b3328" strokeWidth="1" strokeLinejoin="round" />
              {/* nose */}
              <path d="M60.5 51 Q57.5 58 61.5 59" stroke={SKIN_SHADE} strokeWidth="1.6" fill="none" strokeLinecap="round" />
              {/* hair */}
              <path d="M34.5 49 C31 29 44 19 60 19 C78 19 91 29 85.5 49 C84 41 79 35 71 33.5 C63 38 48 38.5 40.5 36 C37.5 40 35.5 44 34.5 49 Z" fill={HAIR} />
              <path d="M46 25 C52 13 71 12 78 22 C70 19.5 58 20.5 46 25 Z" fill={HAIR} />
              {/* brows */}
              <g ref={browsRef}>
                <path d="M43 40.5 Q49 37.5 55 40.5" stroke={HAIR} strokeWidth="2.6" fill="none" strokeLinecap="round" />
                <path d="M65 40.5 Q71 37.5 77 40.5" stroke={HAIR} strokeWidth="2.6" fill="none" strokeLinecap="round" />
              </g>
              {/* eyes */}
              <g ref={eyesRef}>
                <circle ref={leftEyeRef} cx="49" cy="50" r="2.3" fill="#1a1a1a" />
                <circle ref={rightEyeRef} cx="71" cy="50" r="2.3" fill="#1a1a1a" />
              </g>
              {/* glasses */}
              <g stroke={FRAME} strokeWidth="2.3" fill="rgba(255,255,255,0.16)">
                <rect x="40.5" y="43.5" width="17" height="13" rx="3.5" />
                <rect x="62.5" y="43.5" width="17" height="13" rx="3.5" />
              </g>
              <path d="M57.5 48.5 Q60 47 62.5 48.5 M40.5 47.5 L35.5 46.5 M79.5 47.5 L84.5 46.5" stroke={FRAME} strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </button>

      <span
        aria-live="polite"
        className={`pointer-events-none absolute left-[calc(100%+6px)] top-2 whitespace-nowrap rounded-full border border-rule bg-bg px-3 py-1 text-[13px] text-ink transition-all duration-300 ${
          hi ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        }`}
      >
        {hi ? "Hi, I’m Arun" : ""}
      </span>
    </div>
  );
}
