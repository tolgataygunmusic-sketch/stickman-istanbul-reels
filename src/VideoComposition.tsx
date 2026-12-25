import { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { getCamera } from "./animation/cameraMotion";
import { getExpression } from "./animation/expressions";
import { getCharacterX } from "./animation/gestures";
import { getMouthOpen, isSpeaking } from "./animation/lipSync";
import { CameraSystem } from "./components/CameraSystem";
import { Environment } from "./components/Environment";
import { Stickman } from "./components/Stickman";
import { SubtitleRenderer } from "./components/SubtitleRenderer";

export const VideoComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const [fontHandle] = useState(() => delayRender("Loading local Poppins font"));

  useEffect(() => {
    let active = true;
    const font = new FontFace(
      "Poppins",
      `url("${staticFile("fonts/Poppins-SemiBold.ttf")}") format("truetype")`,
      { weight: "600", style: "normal" },
    );
    font
      .load()
      .then((loaded) => {
        document.fonts.add(loaded);
        if (active) continueRender(fontHandle);
      })
      .catch((error) => {
        console.warn("Local Poppins font could not be loaded; using fallback.", error);
        if (active) continueRender(fontHandle);
      });
    return () => {
      active = false;
    };
  }, [fontHandle]);

  const camera = getCamera(frame);
  const expression = getExpression(frame);
  const speaking = isSpeaking(frame);
  const mouthOpen = getMouthOpen(frame);
  const doorOpen = interpolate(
    frame,
    [714, 804],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070d" }}>
      <CameraSystem camera={camera}>
        <Environment frame={frame} doorOpen={doorOpen} />
        <Stickman
          frame={frame}
          x={getCharacterX(frame)}
          y={1450}
          scale={1.25}
          expression={expression}
          speaking={speaking}
          mouthOpen={mouthOpen}
        />
      </CameraSystem>

      <SubtitleRenderer frame={frame} />
      <AbsoluteFill
        style={{
          backgroundColor: "#000000",
          opacity: 1 - camera.fade,
          pointerEvents: "none",
        }}
      />
      <Audio src={staticFile("audio/final-mix.wav")} />
    </AbsoluteFill>
  );
};
