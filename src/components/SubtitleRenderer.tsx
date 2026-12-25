import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { voiceSegments } from "../config/timeline";

const subtitleLines: Record<string, string[]> = {
  "segment-01": ["The door was locked.", "The room was silent."],
  "segment-02": ["Then, from the other side,", "a slow breath."],
  "segment-03": ["No footsteps. No warning."],
  "segment-04": ["Just a shadow moving", "under the door."],
  "segment-05": ["A knock came once.", "Then twice."],
  "segment-06": ["He tried to run,", "but his fear kept him frozen."],
  "segment-07": [
    "And when the door finally opened, he realized",
    "the thing outside already knew his name.",
  ],
};

export const SubtitleRenderer: FC<{ frame: number }> = ({ frame }) => {
  const segment = voiceSegments.find(
    (item) => frame >= item.startFrame && frame < item.endFrame,
  );
  if (!segment) return null;

  const lines = subtitleLines[segment.id] ?? [segment.text];
  const fontSize = segment.id === "segment-07" ? 40 : 50;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 250,
        paddingLeft: 50,
        paddingRight: 50,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: 600,
          fontSize,
          lineHeight: 1.25,
          letterSpacing: 0.1,
          color: "#ffffff",
          textAlign: "center",
          backgroundColor: "rgba(3, 7, 18, 0.74)",
          padding: "14px 20px",
          borderRadius: 14,
          boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)",
          maxWidth: 980,
        }}
      >
        {lines.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
