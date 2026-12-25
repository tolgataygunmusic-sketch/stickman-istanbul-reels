import type { FC } from "react";
import { getIstanbulPose } from "../animation/istanbulGestures";
import { istanbulBlinking, type IstanbulExpression } from "../animation/istanbulExpressions";

type Point = { x: number; y: number };

type IstanbulCharacterProps = {
  frame: number;
  x: number;
  y: number;
  scale?: number;
  expression: IstanbulExpression;
  speaking: boolean;
  mouthOpen: number;
};

const radians = (degrees: number) => (degrees * Math.PI) / 180;
const segment = (start: Point, length: number, angle: number): Point => ({
  x: start.x + length * Math.cos(radians(angle)),
  y: start.y + length * Math.sin(radians(angle)),
});

const Limb: FC<{ start: Point; end: Point; width?: number }> = ({ start, end, width = 14 }) => (
  <g>
    <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#f8fafc" strokeWidth={width + 4} strokeLinecap="round" />
    <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#111827" strokeWidth={width} strokeLinecap="round" />
  </g>
);

export const IstanbulCharacter: FC<IstanbulCharacterProps> = ({
  frame,
  x,
  y,
  scale = 1,
  expression,
  speaking,
  mouthOpen,
}) => {
  const pose = getIstanbulPose(frame);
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

  const wideEyes = expression === "alert" || expression === "surprised";
  const blinking = istanbulBlinking(frame);
  const pupilX = frame < 301 || frame >= 590 ? 3 : 0;
  const phoneVisible = (frame >= 90 && frame < 301) || (frame >= 301 && frame < 420);
  const simitVisible = frame >= 500;
  const restingMouth = expression === "surprised" ? 0.32 : expression === "alert" ? 0.16 : 0;
  const mouth = speaking ? mouthOpen : restingMouth;
  const browY = wideEyes ? -30 : expression === "determined" ? -18 : -22;

  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} aria-label="Headphone stickman protagonist">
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
          <circle r="45" fill="#f8fafc" stroke="#111827" strokeWidth="8" />
          <path d="M -48 5 Q 0 -70 48 5" fill="none" stroke="#111827" strokeWidth="10" strokeLinecap="round" />
          <rect x="-59" y="-16" width="19" height="40" rx="8" fill="#111827" />
          <rect x="40" y="-16" width="19" height="40" rx="8" fill="#111827" />

          {blinking ? (
            <g stroke="#111827" strokeWidth="4" strokeLinecap="round">
              <line x1="-23" y1="-8" x2="-9" y2="-8" />
              <line x1="9" y1="-8" x2="23" y2="-8" />
            </g>
          ) : (
            <g>
              <circle cx="-16" cy="-8" r={wideEyes ? 7 : 4.5} fill="#111827" />
              <circle cx="16" cy="-8" r={wideEyes ? 7 : 4.5} fill="#111827" />
              {wideEyes && (
                <g fill="#f8fafc">
                  <circle cx={-16 + pupilX} cy="-10" r="2" />
                  <circle cx={16 + pupilX} cy="-10" r="2" />
                </g>
              )}
            </g>
          )}

          <g stroke="#111827" strokeWidth="5" strokeLinecap="round">
            <line x1="-26" y1={browY + (wideEyes ? -3 : 0)} x2="-8" y2={browY - 3} />
            <line x1="8" y1={browY - 3} x2="26" y2={browY + (wideEyes ? -3 : 0)} />
          </g>

          {mouth > 0.02 ? (
            <ellipse cx="0" cy="22" rx={10 + mouth * 4} ry={3 + mouth * 11} fill="#111827" />
          ) : expression === "happy" ? (
            <path d="M -12 18 Q 0 32 12 18" fill="none" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          ) : expression === "determined" ? (
            <line x1="-10" y1="22" x2="10" y2="22" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          ) : (
            <path d="M -10 20 Q 0 26 10 20" fill="none" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          )}
        </g>

        {phoneVisible && (
          <g transform={`translate(${rightHand.x} ${rightHand.y})`}>
            <rect x="-11" y="-20" width="22" height="40" rx="4" fill="#1f2937" stroke="#f8fafc" strokeWidth="3" />
            <rect x="-7" y="-15" width="14" height="24" rx="2" fill={frame < 300 ? "#f87171" : "#93c5fd"} />
          </g>
        )}

        {simitVisible && (
          <g transform={`translate(${rightHand.x} ${rightHand.y})`}>
            <circle r="14" fill="none" stroke="#b87333" strokeWidth="7" />
            <g fill="#f5e6c8">
              <circle cx="-5" cy="-12" r="2" />
              <circle cx="8" cy="-8" r="2" />
              <circle cx="12" cy="5" r="2" />
              <circle cx="-9" cy="9" r="2" />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};
