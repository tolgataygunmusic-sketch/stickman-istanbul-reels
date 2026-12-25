import type { FC } from "react";
import { interpolate } from "remotion";

type EnvironmentProps = {
  frame: number;
  doorOpen: number;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Environment: FC<EnvironmentProps> = ({ frame, doorOpen }) => {
  const shadowOpacity = interpolate(
    frame,
    [300, 340, 420, 453],
    [0, 0.85, 0.85, 0],
    clamp,
  );
  const shadowX = interpolate(frame, [320, 450], [690, 865], clamp);
  const silhouetteOpacity = interpolate(doorOpen, [0.18, 0.82], [0, 1], clamp);
  const doorScale = 1 - doorOpen * 0.78;

  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" role="img" aria-label="Dark Victorian room with a locked door">
      <defs>
        <linearGradient id="wallGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#202a3d" />
          <stop offset="100%" stopColor="#0b101b" />
        </linearGradient>
        <radialGradient id="moonlight" cx="22%" cy="28%" r="65%">
          <stop offset="0%" stopColor="#a9c3e2" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#a9c3e2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="floorGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#31251f" />
          <stop offset="100%" stopColor="#100d0c" />
        </linearGradient>
        <linearGradient id="doorGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#493427" />
          <stop offset="100%" stopColor="#1d1310" />
        </linearGradient>
        <radialGradient id="vignette" cx="50%" cy="44%" r="72%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.72" />
        </radialGradient>
        <filter id="shadowBlur" x="-50%" y="-100%" width="200%" height="300%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <rect width="1080" height="1920" fill="url(#wallGradient)" />
      <rect width="1080" height="1450" fill="url(#moonlight)" />

      <g stroke="#334057" strokeWidth="5" opacity="0.55">
        <line x1="270" y1="0" x2="270" y2="1450" />
        <line x1="540" y1="0" x2="540" y2="1450" />
        <line x1="810" y1="0" x2="810" y2="1450" />
        <line x1="0" y1="210" x2="1080" y2="210" />
        <line x1="0" y1="520" x2="1080" y2="520" />
        <line x1="0" y1="830" x2="1080" y2="830" />
        <line x1="0" y1="1140" x2="1080" y2="1140" />
      </g>

      <g>
        <rect x="82" y="272" width="296" height="416" rx="8" fill="#0a1220" stroke="#536178" strokeWidth="18" />
        <rect x="104" y="294" width="252" height="372" fill="#101d34" />
        <circle cx="238" cy="404" r="58" fill="#d9e6f2" opacity="0.82" />
        <circle cx="218" cy="386" r="58" fill="#101d34" opacity="0.35" />
        <g fill="#d9e6f2" opacity="0.65">
          <circle cx="150" cy="350" r="3" />
          <circle cx="300" cy="340" r="4" />
          <circle cx="320" cy="470" r="3" />
          <circle cx="170" cy="500" r="2" />
        </g>
        <g stroke="#536178" strokeWidth="12">
          <line x1="230" y1="294" x2="230" y2="666" />
          <line x1="104" y1="480" x2="356" y2="480" />
        </g>
        <path d="M 70 250 Q 130 420 82 710 L 40 710 L 40 250 Z" fill="#281d2b" />
        <path d="M 390 250 Q 330 420 378 710 L 420 710 L 420 250 Z" fill="#281d2b" />
      </g>

      <g fill="#d9e6f2" opacity="0.28">
        {Array.from({ length: 12 }, (_, index) => {
          const cx = 120 + ((index * 37) % 240);
          const cy = 360 + ((index * 53) % 300) + Math.sin(frame * 0.02 + index) * 10;
          return <circle key={index} cx={cx} cy={cy} r={index % 3 === 0 ? 3 : 2} />;
        })}
      </g>

      <rect x="0" y="1450" width="1080" height="470" fill="url(#floorGradient)" />
      <g stroke="#4a372c" strokeWidth="5" opacity="0.65">
        <line x1="0" y1="1510" x2="1080" y2="1510" />
        <line x1="0" y1="1600" x2="1080" y2="1600" />
        <line x1="0" y1="1720" x2="1080" y2="1720" />
        <line x1="0" y1="1860" x2="1080" y2="1860" />
        <line x1="180" y1="1450" x2="80" y2="1920" />
        <line x1="520" y1="1450" x2="500" y2="1920" />
        <line x1="860" y1="1450" x2="940" y2="1920" />
      </g>

      <rect x="560" y="330" width="400" height="1120" fill="#0c1320" stroke="#4a3328" strokeWidth="24" />

      <g opacity={silhouetteOpacity}>
        <circle cx="770" cy="590" r="58" fill="#020306" />
        <path d="M 770 650 L 770 1110" stroke="#020306" strokeWidth="54" strokeLinecap="round" />
        <path d="M 750 720 L 640 1050 M 790 720 L 900 1050" stroke="#020306" strokeWidth="28" strokeLinecap="round" />
        <path d="M 750 1100 L 700 1430 M 790 1100 L 840 1430" stroke="#020306" strokeWidth="34" strokeLinecap="round" />
        <circle cx="750" cy="580" r="6" fill="#c7d2e0" />
        <circle cx="790" cy="580" r="6" fill="#c7d2e0" />
      </g>

      <g transform={`translate(960 0) scale(${doorScale} 1) translate(-960 0)`}>
        <rect x="560" y="330" width="400" height="1120" fill="url(#doorGradient)" stroke="#624733" strokeWidth="16" />
        <rect x="600" y="400" width="320" height="380" fill="none" stroke="#291b14" strokeWidth="14" />
        <rect x="600" y="830" width="320" height="500" fill="none" stroke="#291b14" strokeWidth="14" />
        <circle cx="610" cy="980" r="20" fill="#b08d57" />
        <line x1="610" y1="980" x2="660" y2="980" stroke="#b08d57" strokeWidth="12" strokeLinecap="round" />
      </g>

      <ellipse cx={shadowX} cy="1452" rx="120" ry="18" fill="#000000" opacity={shadowOpacity * 0.9} filter="url(#shadowBlur)" />
      <rect width="1080" height="1920" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
};
