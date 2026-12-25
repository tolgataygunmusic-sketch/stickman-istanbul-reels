import { Composition } from "remotion";
import { VideoComposition } from "./VideoComposition";
import { IstanbulTest } from "./IstanbulTest";
import { VIDEO_CONFIG } from "./config/videoConfig";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={VIDEO_CONFIG.id}
        component={VideoComposition}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="IstanbulTest"
        component={IstanbulTest}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
