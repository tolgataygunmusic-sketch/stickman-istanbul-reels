import { walkCycle, type WalkAngles } from "./walking";

export type IstanbulPose = WalkAngles & {
  lean: number;
  headTilt: number;
};

const idle: IstanbulPose = {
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

const phone: IstanbulPose = {
  ...idle,
  rightArm: -45,
  rightElbow: -90,
  headTilt: 4,
};

const wave: IstanbulPose = {
  ...idle,
  rightArm: -60,
  rightElbow: -25,
  headTilt: -4,
};

const catchPose: IstanbulPose = {
  ...idle,
  rightArm: -80,
  rightElbow: 0,
  leftArm: 110,
  lean: -4,
  headTilt: -5,
};

const blend = (a: IstanbulPose, b: IstanbulPose, amount: number): IstanbulPose => {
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

const walkingPose = (frame: number, period = 30, intensity = 1): IstanbulPose => ({
  ...walkCycle(frame, period, intensity),
  lean: 2,
  headTilt: 0,
});

const runningPhonePose = (frame: number): IstanbulPose => ({
  ...walkCycle(frame, 20, 1.4),
  rightArm: phone.rightArm,
  rightElbow: phone.rightElbow,
  lean: 6,
  headTilt: 0,
});

export const getIstanbulPose = (frame: number): IstanbulPose => {
  if (frame < 90) return walkingPose(frame);
  if (frame < 120) return blend(walkingPose(90), phone, (frame - 90) / 30);
  if (frame < 214) return phone;
  if (frame < 240) return blend(phone, idle, (frame - 214) / 26);
  if (frame < 301) return { ...idle, bounce: Math.sin(frame * 0.08) * 1.5 };
  if (frame < 390) return runningPhonePose(frame);
  if (frame < 420) return blend(runningPhonePose(390), idle, (frame - 390) / 30);
  if (frame < 500) return { ...idle, rightArm: -55, rightElbow: -20, headTilt: -4 };
  if (frame < 560) return catchPose;
  if (frame < 590) return blend(catchPose, walkingPose(590), (frame - 560) / 30);
  if (frame < 800) return walkingPose(frame, 20, 1.4);
  if (frame < 840) return blend(walkingPose(800, 20, 1.4), wave, (frame - 800) / 40);
  return { ...wave, bounce: Math.sin(frame * 0.06) * 1.2 };
};

export const getIstanbulCharacterX = (frame: number): number => {
  if (frame <= 90) return 180 + (200 * frame) / 90;
  if (frame <= 301) return 380;
  if (frame <= 560) return 380 + (120 * (frame - 301)) / 259;
  if (frame < 590) return 500;
  if (frame <= 800) return 500 + (150 * (frame - 590)) / 210;
  return 650;
};
