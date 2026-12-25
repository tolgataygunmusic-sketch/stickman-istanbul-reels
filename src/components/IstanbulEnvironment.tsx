import type { FC } from "react";
import { interpolate } from "remotion";
import { istanbulEvents } from "../config/istanbulTimeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Windows: FC<{ x: number; y: number; cols: number; rows: number }> = ({ x, y, cols, rows }) => (
  <g>
    {Array.from({ length: cols * rows }, (_, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      return (
        <rect
          key={index}
          x={x + col * 72}
          y={y + row * 105}
          width="42"
          height="62"
          rx="4"
          fill="#243447"
          stroke="#f1e5d0"
          strokeWidth="6"
        />
      );
    })}
  </g>
);

const Simit: FC<{ x: number; y: number; rotation?: number; scale?: number }> = ({ x, y, rotation = 0, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    <circle r="18" fill="none" stroke="#b87333" strokeWidth="9" />
    <g fill="#f5e6c8">
      <circle cx="-7" cy="-15" r="2.5" />
      <circle cx="10" cy="-10" r="2.5" />
      <circle cx="15" cy="6" r="2.5" />
      <circle cx="-11" cy="12" r="2.5" />
    </g>
  </g>
);

const Pedestrian: FC<{ x: number; y: number; frame: number; index: number; cheering: boolean }> = ({ x, y, frame, index, cheering }) => {
  const bob = Math.sin(frame * 0.1 + index) * 3;
  const armY = cheering ? -65 : -20;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(0.55)`} stroke="#111827" strokeWidth="14" strokeLinecap="round">
      <circle cx="0" cy="-300" r="38" fill="#f8fafc" stroke="#111827" strokeWidth="8" />
      <line x1="0" y1="-260" x2="0" y2="-130" />
      <line x1="0" y1="-130" x2="-45" y2="0" />
      <line x1="0" y1="-130" x2="45" y2="0" />
      <line x1="0" y1="-240" x2="-55" y2={armY} />
      <line x1="0" y1="-240" x2="55" y2={armY} />
    </g>
  );
};

export const IstanbulEnvironment: FC<{ frame: number }> = ({ frame }) => {
  const tramProgress = interpolate(frame, [0, 560], [0, 1], clamp);
  const tramX = interpolate(tramProgress, [0, 1], [540, 350]);
  const tramY = interpolate(tramProgress, [0, 1], [1100, 900]);
  const tramScale = interpolate(tramProgress, [0, 1], [0.35, 1]);
  const doorOpen = interpolate(frame, [800, 840], [0, 1], clamp);
  const vendorThrow = interpolate(frame, [400, 420, 440], [0, 1, 0], clamp);
  const cheering = frame >= istanbulEvents.crowdCheerFrame && frame < 820;

  const simitT = interpolate(frame, [420, 500], [0, 1], clamp);
  const simitX = (1 - simitT) ** 2 * 780 + 2 * (1 - simitT) * simitT * 640 + simitT ** 2 * 500;
  const simitY = (1 - simitT) ** 2 * 1250 + 2 * (1 - simitT) * simitT * 900 + simitT ** 2 * 1100;

  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" role="img" aria-label="Istanbul street with tram and simit cart">
      <defs>
        <linearGradient id="istanbulSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fa8bd" />
          <stop offset="100%" stopColor="#d7e2ea" />
        </linearGradient>
        <linearGradient id="tramGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="istanbulVignette" cx="50%" cy="44%" r="72%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.42" />
        </radialGradient>
      </defs>

      <rect width="1080" height="1920" fill="url(#istanbulSky)" />
      <g fill="#e8eef2" opacity="0.65">
        <ellipse cx="220" cy="180" rx="180" ry="55" />
        <ellipse cx="520" cy="120" rx="220" ry="65" />
        <ellipse cx="850" cy="230" rx="190" ry="60" />
      </g>

      <g>
        <rect x="300" y="420" width="180" height="980" fill="#8ea6b8" stroke="#6f8797" strokeWidth="8" />
        <rect x="480" y="500" width="150" height="900" fill="#a9bdc9" stroke="#6f8797" strokeWidth="8" />
        <rect x="630" y="390" width="170" height="1010" fill="#91a8b8" stroke="#6f8797" strokeWidth="8" />
        <Windows x={330} y={470} cols={2} rows={5} />
        <Windows x={505} y={550} cols={2} rows={4} />
        <Windows x={655} y={440} cols={2} rows={5} />
      </g>

      <g>
        <rect x="0" y="260" width="300" height="1190" fill="#c98f7a" stroke="#8f5f52" strokeWidth="10" />
        <path d="M 0 260 L 150 170 L 300 260 Z" fill="#7f4f45" />
        <Windows x={45} y={330} cols={3} rows={6} />
        <rect x="0" y="900" width="300" height="70" fill="#7f1d1d" />
        <path d="M 0 970 L 300 970 L 260 1040 L 40 1040 Z" fill="#b91c1c" />
        <text x="150" y="950" textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize="34" fontWeight="600" fill="#ffffff">KAFE</text>
      </g>

      <g>
        <rect x="780" y="180" width="300" height="1270" fill="#b86f5a" stroke="#7f4f45" strokeWidth="10" />
        <path d="M 780 180 L 930 90 L 1080 180 Z" fill="#6f3f38" />
        <Windows x={825} y={250} cols={3} rows={6} />
        <rect x="780" y="820" width="300" height="70" fill="#7f1d1d" />
        <path d="M 780 890 L 1080 890 L 1040 960 L 820 960 Z" fill="#b91c1c" />
        <text x="930" y="870" textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize="32" fontWeight="600" fill="#ffffff">DURAK</text>
      </g>

      <g stroke="#374151" strokeWidth="12" fill="none">
        <path d="M 120 1450 L 120 500 Q 120 450 170 450 L 220 450" />
        <path d="M 920 1450 L 920 540 Q 920 490 870 490 L 820 490" />
      </g>
      <circle cx="220" cy="450" r="95" fill="url(#lampGlow)" />
      <circle cx="820" cy="490" r="95" fill="url(#lampGlow)" />
      <path d="M 190 450 L 250 450 L 235 500 L 205 500 Z" fill="#fde68a" stroke="#374151" strokeWidth="8" />
      <path d="M 790 490 L 850 490 L 835 540 L 805 540 Z" fill="#fde68a" stroke="#374151" strokeWidth="8" />

      <rect x="0" y="1400" width="1080" height="520" fill="#a89f92" />
      <g stroke="#7c7468" strokeWidth="5" opacity="0.75">
        <line x1="0" y1="1480" x2="1080" y2="1480" />
        <line x1="0" y1="1580" x2="1080" y2="1580" />
        <line x1="0" y1="1700" x2="1080" y2="1700" />
        <line x1="0" y1="1840" x2="1080" y2="1840" />
        <line x1="540" y1="900" x2="160" y2="1920" />
        <line x1="540" y1="900" x2="400" y2="1920" />
        <line x1="540" y1="900" x2="680" y2="1920" />
        <line x1="540" y1="900" x2="920" y2="1920" />
      </g>
      <g stroke="#4b5563" strokeWidth="10">
        <line x1="540" y1="900" x2="260" y2="1920" />
        <line x1="540" y1="900" x2="500" y2="1920" />
        <line x1="540" y1="900" x2="580" y2="1920" />
        <line x1="540" y1="900" x2="820" y2="1920" />
      </g>

      <Pedestrian x={250} y={1400} frame={frame} index={0} cheering={cheering} />
      <Pedestrian x={450} y={1390} frame={frame} index={1} cheering={cheering} />
      <Pedestrian x={600} y={1410} frame={frame} index={2} cheering={cheering} />

      <g transform={`translate(${tramX} ${tramY}) scale(${tramScale})`}>
        <rect x="20" y="-30" width="320" height="40" rx="12" fill="#e5e7eb" stroke="#4b5563" strokeWidth="8" />
        <path d="M 120 -30 L 180 -110 L 240 -30 M 150 -110 L 210 -110" fill="none" stroke="#374151" strokeWidth="10" />
        <rect x="0" y="0" width="360" height="520" rx="30" fill="url(#tramGradient)" stroke="#7f1d1d" strokeWidth="8" />
        <rect x="100" y="10" width="160" height="42" rx="6" fill="#7f1d1d" />
        <text x="180" y="40" textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize="22" fontWeight="600" fill="#ffffff">T1  ISTANBUL</text>
        <g fill="#bfdbfe" stroke="#1f2937" strokeWidth="7">
          <rect x="30" y="70" width="70" height="125" rx="6" />
          <rect x="120" y="70" width="70" height="125" rx="6" />
          <rect x="210" y="70" width="70" height="125" rx="6" />
        </g>
        <rect x="250" y="180" width="80" height="340" fill="#111827" />
        <rect x={250 - doorOpen * 35} y="180" width="40" height="340" fill="#991b1b" stroke="#7f1d1d" strokeWidth="5" />
        <rect x={290 + doorOpen * 35} y="180" width="40" height="340" fill="#991b1b" stroke="#7f1d1d" strokeWidth="5" />
        <circle cx="180" cy="400" r="35" fill="#fef3c7" stroke="#7f1d1d" strokeWidth="8" />
        <circle cx="80" cy="540" r="35" fill="#111827" />
        <circle cx="280" cy="540" r="35" fill="#111827" />
      </g>

      <g transform="translate(800 1120)">
        <rect x="0" y="0" width="220" height="180" rx="12" fill="#b45309" stroke="#7c2d12" strokeWidth="8" />
        <rect x="-10" y="-50" width="240" height="55" fill="#f8fafc" stroke="#7c2d12" strokeWidth="6" />
        <path d="M 0 -50 L 30 5 M 60 -50 L 90 5 M 120 -50 L 150 5 M 180 -50 L 210 5" stroke="#dc2626" strokeWidth="24" />
        <circle cx="45" cy="190" r="35" fill="#111827" />
        <circle cx="175" cy="190" r="35" fill="#111827" />
        <Simit x={55} y={-70} scale={0.8} />
        <Simit x={110} y={-70} scale={0.8} />
        <Simit x={165} y={-70} scale={0.8} />
        <text x="110" y="105" textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize="28" fontWeight="600" fill="#ffffff">SİMİT</text>
      </g>

      <g transform="translate(740 1500) scale(0.65)" stroke="#111827" strokeWidth="16" strokeLinecap="round">
        <circle cx="0" cy="-300" r="42" fill="#f8fafc" stroke="#111827" strokeWidth="8" />
        <path d="M -45 -325 L 45 -325 L 30 -355 L -30 -355 Z" fill="#374151" stroke="#111827" strokeWidth="6" />
        <line x1="0" y1="-260" x2="0" y2="-130" />
        <line x1="0" y1="-130" x2="-45" y2="0" />
        <line x1="0" y1="-130" x2="45" y2="0" />
        <line x1="0" y1="-240" x2="-55" y2="-180" />
        <line x1="0" y1="-240" x2={55 + vendorThrow * 20} y2={-180 - vendorThrow * 120} />
        <circle cx="-15" cy="-305" r="4" fill="#111827" stroke="none" />
        <circle cx="15" cy="-305" r="4" fill="#111827" stroke="none" />
      </g>

      {frame >= 420 && frame < 500 && <Simit x={simitX} y={simitY} rotation={simitT * 540} scale={1.1} />}
      {frame >= 400 && frame < 440 && <Simit x={780} y={1250 - vendorThrow * 40} scale={0.9} />}

      <rect width="1080" height="1920" fill="url(#istanbulVignette)" pointerEvents="none" />
    </svg>
  );
};
