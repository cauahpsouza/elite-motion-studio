import { Composition } from "remotion";
import { Elite53Anos } from "./compositions/Elite53Anos";

export const RemotionRoot = () => (
  <Composition
    id="Elite53Anos"
    component={Elite53Anos}
    durationInFrames={1140}
    fps={30}
    width={1080}
    height={1920}
  />
);
