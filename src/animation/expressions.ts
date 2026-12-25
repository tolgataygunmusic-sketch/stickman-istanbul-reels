export type Expression = "neutral" | "alert" | "fear" | "terror";

export const getExpression = (frame: number): Expression => {
  if (frame < 120) return "neutral";
  if (frame < 276) return "alert";
  if (frame < 453) return "fear";
  return "terror";
};

export const isBlinking = (frame: number): boolean => {
  return frame % 97 < 4 || frame % 131 < 3;
};
