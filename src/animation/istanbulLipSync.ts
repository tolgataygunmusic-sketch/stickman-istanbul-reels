import { istanbulVoiceSegments } from "../config/istanbulTimeline";

export const getIstanbulVoiceSegment = (frame: number) => {
  return istanbulVoiceSegments.find(
    (segment) => frame >= segment.startFrame && frame < segment.endFrame,
  );
};

export const istanbulSpeaking = (frame: number): boolean => {
  return getIstanbulVoiceSegment(frame) !== undefined;
};

export const getIstanbulMouthOpen = (frame: number): number => {
  const segment = getIstanbulVoiceSegment(frame);
  if (!segment) return 0;
  const localFrame = frame - segment.startFrame;
  const wave =
    Math.abs(Math.sin(localFrame * 0.55)) * 0.65 +
    Math.abs(Math.sin(localFrame * 1.27)) * 0.25;
  return Math.min(1, 0.18 + wave);
};
