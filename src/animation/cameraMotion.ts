import { Easing, interpolate } from "remotion";
import { animationEvents } from "../config/timeline";

export type CameraState = {
  scale: number;
  x: number;
  y: number;
  shakeX: number;
  shakeY: number;
  fade: number;
};

const easing = Easing.bezier(0.4, 0, 0.2, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const getCamera = (frame: number): CameraState => {
  const scale = interpolate(
    frame,
    [0, 120, 134, 276, 453, 698, 780, 892, 900],
    [1, 1.06, 1.08, 1.18, 1.22, 1.25, 1.32, 1.28, 1.28],
    { ...clamp, easing },
  );
  const x = interpolate(
    frame,
    [0, 134, 276, 453, 698, 900],
    [0, 0, -70, -50, -90, -90],
    { ...clamp, easing },
  );
  const y = interpolate(
    frame,
    [0, 134, 276, 453, 698, 900],
    [0, 0, -60, -90, -130, -130],
    { ...clamp, easing },
  );
  const fade = interpolate(frame, [0, 12, 888, 900], [0, 1, 1, 0], clamp);

  let shakeX = 0;
  let shakeY = 0;
  for (const knockFrame of animationEvents.knockFrames) {
    const distance = frame - knockFrame;
    if (distance >= 0 && distance < 8) {
      const amplitude = 8 * (1 - distance / 8);
      shakeX += Math.sin(distance * 2.4) * amplitude;
      shakeY += Math.cos(distance * 3.1) * amplitude * 0.6;
    }
  }

  return { scale, x, y, shakeX, shakeY, fade };
};
