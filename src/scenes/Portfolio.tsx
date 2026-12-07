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

export const Portfolio = () => {
  const { fps } = useVideoConfig();
  return (
    <Canvas>
      <DissolveSequence name="Running" durationInFrames={2 * fps}>
        <Photo
          src="running-feminino"
          position="52% 26%"
          drift={0.05}
          duration={2}
        />
        <Shade />
        <Label>RUNNING</Label>
        <Rule top={1225} />
        <Heading top={1280} size={112}>
          {"MUITO ALÉM\nDO FUTEBOL."}
        </Heading>
      </DissolveSequence>
      <DissolveSequence
        name="Fitness"
        from={2 * fps}
        durationInFrames={1.5 * fps}
      >
        <Photo
          src="treino-masculino"
          position="50% 28%"
          drift={0.025}
          duration={1.5}
        />
        <Shade />
        <Label>FITNESS</Label>
        <Heading top={1305} size={112}>
          {"FORÇA EM\nMOVIMENTO."}
        </Heading>
      </DissolveSequence>
      <DissolveSequence
        name="Hidro"
        from={3.5 * fps}
        durationInFrames={1.5 * fps}
      >
        <Photo src="hidro" position="52% 30%" drift={0.025} duration={1.5} />
        <Shade />
        <Label>HIDRO</Label>
        <Heading top={1260} size={108}>
          {"SEU RITMO.\nSEU ESPORTE."}
        </Heading>
      </DissolveSequence>
      <DissolveSequence
        name="Inverno"
        from={5 * fps}
        durationInFrames={2 * fps}
      >
        <Photo
          src="inverno-casal"
          position="50% 10%"
          drift={0.035}
          duration={2}
        />
        <Shade strong />
        <Label>INVERNO</Label>
        <Rule top={1230} />
        <Heading top={1280} size={112}>
          {"EM TODAS\nAS ESTAÇÕES."}
        </Heading>
      </DissolveSequence>
    </Canvas>
  );
};
