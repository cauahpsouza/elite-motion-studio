import { DissolveSequence } from "../components/Design";
import { useVideoConfig } from "remotion";
import { Canvas, Heading, Label, Photo, Rule } from "../components/Design";
import { palette } from "../styles/theme";
export const Origins = () => {
  const { fps } = useVideoConfig();
  return (
    <Canvas light>
      <Label color={palette.navy}>MATÃO — SÃO PAULO</Label>
      <Heading top={315} size={220} color={palette.navy}>
        1973
      </Heading>
      <DissolveSequence transparent durationInFrames={3 * fps}>
        <Photo
          src="calcao-1051-detalhe"
          style={{ left: 470, top: 610, width: 550, height: 830 }}
          fit="contain"
          drift={0}
        />
        <Photo
          src="calcao-1050-detalhe"
          style={{ left: 45, top: 660, width: 450, height: 710 }}
          fit="contain"
          drift={0}
        />
      </DissolveSequence>
      <DissolveSequence transparent from={3 * fps} durationInFrames={3 * fps}>
        <Photo
          src="calcao-1052-detalhe"
          style={{ left: 470, top: 610, width: 550, height: 830 }}
          fit="contain"
          drift={0}
        />
        <Photo
          src="calcao-1051-detalhe"
          style={{ left: 45, top: 660, width: 450, height: 710 }}
          fit="contain"
          drift={0}
        />
      </DissolveSequence>
      <div
        style={{
          position: "absolute",
          top: 1400,
          width: 1080,
          height: 520,
          background: palette.navy,
        }}
      />
      <Rule top={1430} />
      <Heading top={1460} size={90} color={palette.white}>
        {"TUDO COMEÇOU COM UM CALÇÃO."}
      </Heading>
      <Label
        top={1700}
        color={palette.muted}
        style={{ fontSize: 34, letterSpacing: 0 }}
      >
        Fotografias da coleção 2026
      </Label>
    </Canvas>
  );
};
