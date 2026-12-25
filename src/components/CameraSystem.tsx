import type { FC, ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import type { CameraState } from "../animation/cameraMotion";

type CameraSystemProps = {
  camera: CameraState;
  children: ReactNode;
};

export const CameraSystem: FC<CameraSystemProps> = ({ camera, children }) => {
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${camera.x + camera.shakeX}px, ${camera.y + camera.shakeY}px) scale(${camera.scale})`,
        transformOrigin: "540px 960px",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
