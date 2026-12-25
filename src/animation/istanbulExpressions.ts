export type IstanbulExpression = "neutral" | "alert" | "surprised" | "happy" | "determined";

export const getIstanbulExpression = (frame: number): IstanbulExpression => {
  if (frame < 106) return "neutral";
  if (frame < 301) return "alert";
  if (frame < 500) return "surprised";
  if (frame < 590) return "happy";
  if (frame < 800) return "determined";
  return "happy";
};

export const istanbulBlinking = (frame: number): boolean => {
  return frame % 89 < 4 || frame % 127 < 3;
};
