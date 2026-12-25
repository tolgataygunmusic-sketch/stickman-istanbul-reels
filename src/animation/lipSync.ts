import { voiceSegments } from "../config/timeline";

export const getActiveVoiceSegment = (frame: number) => {
  return voiceSegments.find(
    (segment) => frame >= segment.startFrame && frame < segment.endFrame,
  );
};

export const isSpeaking = (frame: number): boolean => {
  return getActiveVoiceSegment(frame) !== undefined;
};

export const getMouthOpen = (frame: number): number => {
  const segment = getActiveVoiceSegment(frame);
  if (!segment) return 0;
  const localFrame = frame - segment.startFrame;
  const wave =
    Math.abs(Math.sin(localFrame * 0.55)) * 0.65 +
    Math.abs(Math.sin(localFrame * 1.27)) * 0.25;
  return Math.min(1, 0.18 + wave);
};
