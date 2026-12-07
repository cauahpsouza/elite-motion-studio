import { DissolveSequence } from "../components/Design";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Opening } from "../scenes/Opening";
import { Origins } from "../scenes/Origins";
import { Evolution } from "../scenes/Evolution";
import { Technology } from "../scenes/Technology";
import { Portfolio } from "../scenes/Portfolio";
import { Generations } from "../scenes/Generations";
import { Closing } from "../scenes/Closing";
import { palette } from "../styles/theme";
import "../styles/fonts";
import { OriginalSoundtrack } from "../components/OriginalSoundtrack";

export const Elite53Anos = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: palette.ink }}>
      <OriginalSoundtrack />
      <>
        <DissolveSequence name="01 · 53 anos" durationInFrames={4 * fps}>
          <Opening />
        </DissolveSequence>
        <DissolveSequence
          name="02 · Tudo começou com um calção"
          from={4 * fps}
          durationInFrames={6 * fps}
        >
          <Origins />
        </DissolveSequence>
        <DissolveSequence
          name="03 · Evolução"
          from={10 * fps}
          durationInFrames={4 * fps}
        >
          <Evolution />
        </DissolveSequence>
        <DissolveSequence
          name="04 · Tecnologia"
          from={14 * fps}
          durationInFrames={7 * fps}
        >
          <Technology />
        </DissolveSequence>
        <DissolveSequence
          name="05 · Muito além do futebol"
          from={21 * fps}
          durationInFrames={7 * fps}
        >
          <Portfolio />
        </DissolveSequence>
        <DissolveSequence
          name="06 · Do Kids ao Plus Size"
          from={28 * fps}
          durationInFrames={6 * fps}
        >
          <Generations />
        </DissolveSequence>
        <DissolveSequence
          name="07 · Assinatura institucional"
          from={34 * fps}
          durationInFrames={4 * fps}
        >
          <Closing />
        </DissolveSequence>
      </>
    </AbsoluteFill>
  );
};
