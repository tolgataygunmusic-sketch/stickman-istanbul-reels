export type WalkAngles = {
  leftLeg: number;
  rightLeg: number;
  leftKnee: number;
  rightKnee: number;
  leftArm: number;
  rightArm: number;
  leftElbow: number;
  rightElbow: number;
  bounce: number;
};

export const walkCycle = (
  frame: number,
  period = 30,
  intensity = 1,
): WalkAngles => {
  const phase = (frame / period) * Math.PI * 2;
  const cosine = Math.cos(phase);
  return {
    leftLeg: 90 - 30 * intensity * cosine,
    rightLeg: 90 + 30 * intensity * cosine,
    leftKnee: 18 * intensity * Math.max(0, Math.sin(phase + Math.PI / 2)),
    rightKnee: 18 * intensity * Math.max(0, Math.sin(phase + (3 * Math.PI) / 2)),
    leftArm: 90 + 24 * intensity * cosine,
    rightArm: 90 - 24 * intensity * cosine,
    leftElbow: 12,
    rightElbow: 12,
    bounce: -5 * intensity * Math.abs(Math.sin(phase)),
  };
};
