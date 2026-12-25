import { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { getIstanbulCamera } from "./animation/istanbulCamera";
import { getIstanbulExpression } from "./animation/istanbulExpressions";
import { getIstanbulCharacterX } from "./animation/istanbulGestures";
import { getIstanbulMouthOpen, istanbulSpeaking } from "./animation/istanbulLipSync";
import { CameraSystem } from "./components/CameraSystem";
import { IstanbulCharacter } from "./components/IstanbulCharacter";
import { IstanbulEnvironment } from "./components/IstanbulEnvironment";
import { IstanbulSubtitles } from "./components/IstanbulSubtitles";

export const IstanbulTest: React.FC = () => {
  const frame = useCurrentFrame();
  const [fontHandle] = useState(() => delayRender("Loading local Poppins font"));

  useEffect(() => {
    let active = true;
    const font = new FontFace(
      "Poppins",
      `url("${staticFile("fonts/Poppins-SemiBold.ttf")}") format("truetype")`,
      { weight: "600", style: "normal" },
    );
    font.load()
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

  const camera = getIstanbulCamera(frame);
  const expression = getIstanbulExpression(frame);
  const speaking = istanbulSpeaking(frame);
  const mouthOpen = getIstanbulMouthOpen(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: "#d7e2ea" }}>
      <CameraSystem camera={camera}>
        <IstanbulEnvironment frame={frame} />
        <IstanbulCharacter
          frame={frame}
          x={getIstanbulCharacterX(frame)}
          y={1500}
          scale={1.15}
          expression={expression}
          speaking={speaking}
          mouthOpen={mouthOpen}
        />
      </CameraSystem>
      <IstanbulSubtitles frame={frame} />
      <AbsoluteFill
        style={{
          backgroundColor: "#000000",
          opacity: 1 - camera.fade,
          pointerEvents: "none",
        }}
      />
      <Audio src={staticFile("audio/istanbul/final-mix.wav")} />
    </AbsoluteFill>
  );
};
