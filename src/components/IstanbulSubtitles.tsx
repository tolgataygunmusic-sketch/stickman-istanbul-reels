import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { istanbulVoiceSegments } from "../config/istanbulTimeline";

const linesBySegment: Record<string, string[]> = {
  "segment-01": ["My meeting starts", "in ten minutes."],
  "segment-02": ["The tram is coming,", "but my phone is dying."],
  "segment-03": ["The simit cart", "is closing too."],
  "segment-04": ["I run down the street", "and call my friend."],
  "segment-05": ["Then the vendor throws me", "the last simit."],
  "segment-06": ["I catch it,", "and the tram stops."],
  "segment-07": ["Now I just need", "to catch the tram."],
  "segment-08": ["The driver honks,", "and the crowd cheers."],
  "segment-09": ["I finally make it", "to the tram."],
};

export const IstanbulSubtitles: FC<{ frame: number }> = ({ frame }) => {
  const segment = istanbulVoiceSegments.find(
    (item) => frame >= item.startFrame && frame < item.endFrame,
  );
  if (!segment) return null;
  const lines = linesBySegment[segment.id] ?? [segment.text];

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
          fontSize: 46,
          lineHeight: 1.25,
          color: "#ffffff",
          textAlign: "center",
          backgroundColor: "rgba(3, 7, 18, 0.74)",
          padding: "14px 20px",
          borderRadius: 14,
          boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)",
          maxWidth: 980,
        }}
      >
        {lines.map((line) => <div key={line}>{line}</div>)}
      </div>
    </AbsoluteFill>
  );
};
