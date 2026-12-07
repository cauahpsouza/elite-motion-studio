import { Audio } from "@remotion/media";
import { staticFile } from "remotion";

// Original v2 track. Institutional reuse explicitly authorized by the user.
// The local derivative contains only a short fade-out; timing/pitch unchanged.
export const OriginalSoundtrack = () => (
  <Audio
    name="Trilha original autorizada"
    src={staticFile("assets/audio/elite-original-v4.m4a")}
  />
);
