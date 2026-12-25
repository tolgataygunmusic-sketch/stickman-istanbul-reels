import { walkCycle, type WalkAngles } from "./walking";

export type PoseAngles = WalkAngles & {
  lean: number;
  headTilt: number;
};

const idle: PoseAngles = {
  leftLeg: 88,
  rightLeg: 92,
  leftKnee: 0,
  rightKnee: 0,
  leftArm: 100,
  rightArm: 80,
  leftElbow: 8,
  rightElbow: 8,
  bounce: 0,
  lean: 0,
  headTilt: 0,
};

const reach: PoseAngles = {
  ...idle,
  rightArm: 0,
  rightElbow: 0,
  lean: 5,
  headTilt: 5,
};

const recoil: PoseAngles = {
  ...idle,
  leftArm: -120,
  rightArm: -60,
  leftElbow: -30,
  rightElbow: 30,
  leftLeg: 80,
  rightLeg: 100,
  leftKnee: 15,
  rightKnee: 15,
  lean: -12,
  headTilt: -8,
};

const freeze: PoseAngles = {
  ...idle,
  leftArm: 110,
  rightArm: 70,
  leftElbow: 20,
  rightElbow: 20,
  lean: -6,
  headTilt: -6,
};

const blend = (a: PoseAngles, b: PoseAngles, amount: number): PoseAngles => {
  const t = Math.max(0, Math.min(1, amount));
  const mix = (from: number, to: number) => from + (to - from) * t;
  return {
    leftLeg: mix(a.leftLeg, b.leftLeg),
    rightLeg: mix(a.rightLeg, b.rightLeg),
    leftKnee: mix(a.leftKnee, b.leftKnee),
    rightKnee: mix(a.rightKnee, b.rightKnee),
    leftArm: mix(a.leftArm, b.leftArm),
    rightArm: mix(a.rightArm, b.rightArm),
    leftElbow: mix(a.leftElbow, b.leftElbow),
    rightElbow: mix(a.rightElbow, b.rightElbow),
    bounce: mix(a.bounce, b.bounce),
    lean: mix(a.lean, b.lean),
    headTilt: mix(a.headTilt, b.headTilt),
  };
};

const walkingPose = (frame: number, period = 30, intensity = 1): PoseAngles => ({
  ...walkCycle(frame, period, intensity),
  lean: 2,
  headTilt: 0,
});

export const getPoseAngles = (frame: number): PoseAngles => {
  if (frame < 90) return walkingPose(frame);
  if (frame < 120) return blend(walkingPose(90), reach, (frame - 90) / 30);
  if (frame < 150) return reach;
  if (frame < 170) return blend(reach, idle, (frame - 150) / 20);
  if (frame < 457) {
    return { ...idle, bounce: Math.sin(frame * 0.08) * 1.5 };
  }
  if (frame < 487) return blend(idle, recoil, (frame - 457) / 30);
  if (frame < 570) return { ...recoil, bounce: Math.sin(frame * 0.15) * 1.2 };
  if (frame < 590) {
    return blend(recoil, walkingPose(590, 20, 1.3), (frame - 570) / 20);
  }
  if (frame < 620) return walkingPose(frame, 20, 1.3);
  if (frame < 640) {
    return blend(walkingPose(620, 20, 1.3), freeze, (frame - 620) / 20);
  }
  return { ...freeze, bounce: Math.sin(frame * 0.06) * 1.2 };
};

export const getCharacterX = (frame: number): number => {
  if (frame <= 90) return 160 + (290 * frame) / 90;
  if (frame < 590) return 450;
  if (frame < 620) return 450 + (50 * (frame - 590)) / 30;
  return 500;
};
