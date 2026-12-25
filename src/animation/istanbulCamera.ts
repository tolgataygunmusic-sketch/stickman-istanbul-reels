import { Easing, interpolate } from "remotion";
import { istanbulEvents } from "../config/istanbulTimeline";

export type IstanbulCameraState = {
  scale: number;
  x: number;
  y: number;
  shakeX: number;
  shakeY: number;
  fade: number;
};

const easing = Easing.bezier(0.4, 0, 0.2, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const getIstanbulCamera = (frame: number): IstanbulCameraState => {
  const scale = interpolate(
    frame,
    [0, 102, 214, 301, 497, 585, 667, 800, 868, 900],
    [1, 1.04, 1.08, 1.12, 1.16, 1.2, 1.22, 1.25, 1.22, 1.22],
    { ...clamp, easing },
  );
  const x = interpolate(
    frame,
    [0, 102, 301, 497, 667, 900],
    [0, 0, -40, -80, -100, -100],
    { ...clamp, easing },
  );
  const y = interpolate(
    frame,
    [0, 102, 301, 497, 667, 900],
    [0, 0, -40, -80, -120, -120],
    { ...clamp, easing },
  );
  const fade = interpolate(frame, [0, 12, 868, 900], [0, 1, 1, 0], clamp);

  let shakeX = 0;
  let shakeY = 0;
  const distance = frame - istanbulEvents.tramStopFrame;
  if (distance >= 0 && distance < 6) {
    const amplitude = 5 * (1 - distance / 6);
    shakeX = Math.sin(distance * 2.5) * amplitude;
    shakeY = Math.cos(distance * 3) * amplitude * 0.5;
  }

  return { scale, x, y, shakeX, shakeY, fade };
};
