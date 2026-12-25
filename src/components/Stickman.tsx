import type { FC } from "react";
import { getPoseAngles } from "../animation/gestures";
import { isBlinking, type Expression } from "../animation/expressions";

type Point = { x: number; y: number };

type StickmanProps = {
  frame: number;
  x: number;
  y: number;
  scale?: number;
  expression: Expression;
  speaking: boolean;
  mouthOpen: number;
};

const radians = (degrees: number) => (degrees * Math.PI) / 180;

const segment = (start: Point, length: number, angle: number): Point => ({
  x: start.x + length * Math.cos(radians(angle)),
  y: start.y + length * Math.sin(radians(angle)),
});

const Limb: FC<{ start: Point; end: Point; width?: number }> = ({ start, end, width = 14 }) => {
  return (
    <g>
      <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#080d18" strokeWidth={width + 6} strokeLinecap="round" />
      <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#eef2f7" strokeWidth={width} strokeLinecap="round" />
    </g>
  );
};

export const Stickman: FC<StickmanProps> = ({
  frame,
  x,
  y,
  scale = 1,
  expression,
  speaking,
  mouthOpen,
}) => {
  const pose = getPoseAngles(frame);
  const hip = { x: 0, y: -160 + pose.bounce };
  const shoulder = {
    x: hip.x + 130 * Math.sin(radians(pose.lean)),
    y: hip.y - 130 * Math.cos(radians(pose.lean)),
  };
  const head = {
    x: shoulder.x + 65 * Math.sin(radians(pose.headTilt)),
    y: shoulder.y - 65 * Math.cos(radians(pose.headTilt)),
  };

  const leftHip = { x: hip.x - 8, y: hip.y };
  const rightHip = { x: hip.x + 8, y: hip.y };
  const leftKnee = segment(leftHip, 85, pose.leftLeg);
  const rightKnee = segment(rightHip, 85, pose.rightLeg);
  const leftFoot = segment(leftKnee, 85, pose.leftLeg + pose.leftKnee);
  const rightFoot = segment(rightKnee, 85, pose.rightLeg + pose.rightKnee);

  const leftShoulder = { x: shoulder.x - 8, y: shoulder.y + 5 };
  const rightShoulder = { x: shoulder.x + 8, y: shoulder.y + 5 };
  const leftElbow = segment(leftShoulder, 75, pose.leftArm);
  const rightElbow = segment(rightShoulder, 75, pose.rightArm);
  const leftHand = segment(leftElbow, 70, pose.leftArm + pose.leftElbow);
  const rightHand = segment(rightElbow, 70, pose.rightArm + pose.rightElbow);

  const wideEyes = expression === "fear" || expression === "terror";
  const blinking = isBlinking(frame);
  const pupilX = expression === "neutral" ? 0 : 3;
  const restingMouth = expression === "terror" ? 0.35 : expression === "fear" ? 0.18 : 0;
  const mouth = speaking ? mouthOpen : restingMouth;
  const browY = wideEyes ? -30 : -22;

  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0 }}
      aria-label="Stickman protagonist"
    >
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Limb start={leftHip} end={leftKnee} />
      <Limb start={leftKnee} end={leftFoot} />
      <Limb start={rightHip} end={rightKnee} />
      <Limb start={rightKnee} end={rightFoot} />
      <Limb start={leftFoot} end={{ x: leftFoot.x + 28, y: leftFoot.y }} width={12} />
      <Limb start={rightFoot} end={{ x: rightFoot.x + 28, y: rightFoot.y }} width={12} />

      <Limb start={leftShoulder} end={leftElbow} />
      <Limb start={leftElbow} end={leftHand} width={12} />

      <Limb start={hip} end={shoulder} width={16} />
      <Limb start={shoulder} end={{ x: head.x, y: head.y + 40 }} width={12} />

      <Limb start={rightShoulder} end={rightElbow} />
      <Limb start={rightElbow} end={rightHand} width={12} />

      <g transform={`translate(${head.x} ${head.y}) rotate(${pose.headTilt})`}>
        <circle r="45" fill="#0b1020" stroke="#eef2f7" strokeWidth="9" />

        {blinking ? (
          <g stroke="#eef2f7" strokeWidth="4" strokeLinecap="round">
            <line x1="-23" y1="-8" x2="-9" y2="-8" />
            <line x1="9" y1="-8" x2="23" y2="-8" />
          </g>
        ) : (
          <g>
            <circle cx="-16" cy="-8" r={wideEyes ? 8 : 5} fill="#ffffff" />
            <circle cx="16" cy="-8" r={wideEyes ? 8 : 5} fill="#ffffff" />
            <circle cx={-16 + pupilX} cy="-8" r={wideEyes ? 3 : 2} fill="#05070d" />
            <circle cx={16 + pupilX} cy="-8" r={wideEyes ? 3 : 2} fill="#05070d" />
          </g>
        )}

        <g stroke="#eef2f7" strokeWidth="5" strokeLinecap="round">
          <line x1="-26" y1={browY + (wideEyes ? -3 : 0)} x2="-8" y2={browY - 3} />
          <line x1="8" y1={browY - 3} x2="26" y2={browY + (wideEyes ? -3 : 0)} />
        </g>

        {mouth > 0.02 ? (
          <ellipse cx="0" cy="22" rx={10 + mouth * 4} ry={3 + mouth * 11} fill="#05070d" stroke="#eef2f7" strokeWidth="3" />
        ) : (
          <path d="M -10 20 Q 0 26 10 20" fill="none" stroke="#eef2f7" strokeWidth="4" strokeLinecap="round" />
        )}
      </g>
    </g>
    </svg>
  );
};
