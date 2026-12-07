import { DissolveSequence } from "../components/Design";
import { useVideoConfig } from "remotion";
import {
  Canvas,
  Heading,
  Label,
  Photo,
  Rule,
  Shade,
} from "../components/Design";
import { palette } from "../styles/theme";

export const Generations = () => {
  const { fps } = useVideoConfig();
  return (
    <Canvas>
      <DissolveSequence name="Kids e adolescentes" durationInFrames={2.5 * fps}>
        <Photo
          src="kids-dupla"
          position="50% 18%"
          drift={0.035}
          duration={2.5}
        />
        <Shade />
        <Label>NOVAS GERAÇÕES</Label>
        <Rule top={1260} />
        <Heading top={1310} size={145}>
          DO KIDS...
        </Heading>
      </DissolveSequence>
      <DissolveSequence
        name="Plus Size feminino e masculino"
        from={2.5 * fps}
        durationInFrames={3.5 * fps}
      >
        <Canvas light>
          <Label color={palette.navy}>PARA UMA VIDA EM MOVIMENTO</Label>
          <Heading top={320} size={100} color={palette.navy}>
            {"...AO PLUS SIZE."}
          </Heading>
          <Photo
            src="plus-masculino"
            style={{
              left: 90,
              top: 550,
              width: 440,
              height: 1070,
              right: "auto",
              bottom: "auto",
            }}
            position="50% 12%"
            drift={0.015}
          />
          <Photo
            src="plus-feminino"
            style={{
              left: 530,
              top: 550,
              width: 430,
              height: 1070,
              right: "auto",
              bottom: "auto",
            }}
            position="50% 12%"
            drift={0.015}
          />

          <Rule top={510} />
        </Canvas>
      </DissolveSequence>
    </Canvas>
  );
};
