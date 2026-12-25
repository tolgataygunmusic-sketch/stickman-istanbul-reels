import { Composition } from "remotion";
import { VideoComposition } from "./VideoComposition";
import { VIDEO_CONFIG } from "./config/videoConfig";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id={VIDEO_CONFIG.id}
      component={VideoComposition}
      durationInFrames={VIDEO_CONFIG.durationInFrames}
      fps={VIDEO_CONFIG.fps}
      width={VIDEO_CONFIG.width}
      height={VIDEO_CONFIG.height}
    />
  );
};
