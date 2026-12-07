import { DissolveSequence } from "../components/Design";
import { useVideoConfig } from "remotion";
import { Canvas, Heading, Label, Photo, Rule } from "../components/Design";
import { palette } from "../styles/theme";

const TechBase = ({
  src,
  children,
}: {
  src: string;
  children: React.ReactNode;
}) => (
  <Canvas>
    <Photo
      src={src}
      style={{ height: 1280 }}
      position="50% 28%"
      drift={0.04}
      duration={2.5}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg,rgba(7,16,25,.6),transparent 32%)",
      }}
    />
    <Label top={1220} style={{ fontSize: 30, letterSpacing: 2, zIndex: 1 }}>
      TECNOLOGIA PARA VESTIR
    </Label>
    <div
      style={{
        position: "absolute",
        top: 1170,
        width: 1080,
        height: 750,
        backgroundColor: palette.navy,
        clipPath: "polygon(0 8%,100% 0,100% 100%,0 100%)",
      }}
    />
    {children}
  </Canvas>
);

export const Technology = () => {
  const { fps } = useVideoConfig();
  return (
    <Canvas>
      <DissolveSequence
        name="FLEX · macaquinho 129.411"
        durationInFrames={2.5 * fps}
      >
        <TechBase src="flex-macaquinho">
          <Heading top={1280} size={88} width={810} color={palette.white}>
            {"LIBERDADE\nEM CADA GESTO."}
          </Heading>
          <Label top={1455} style={{ fontSize: 36, letterSpacing: 2 }}>
            FLEX / MULTISPORT
          </Label>
          <Label
            top={1510}
            color={palette.muted}
            style={{ fontSize: 44, letterSpacing: 0 }}
          >
            Elasticidade ativa.
          </Label>
        </TechBase>
      </DissolveSequence>
      <DissolveSequence
        name="DRY LINE · camiseta 135.556"
        from={2.5 * fps}
        durationInFrames={2.5 * fps}
      >
        <TechBase src="dry-camiseta">
          <Heading top={1280} size={88} width={810} color={palette.white}>
            {"CONFORTO.\nPERFORMANCE."}
          </Heading>
          <Label top={1455} style={{ fontSize: 36, letterSpacing: 2 }}>
            DRY LINE
          </Label>
          <Label
            top={1510}
            color={palette.muted}
            style={{ fontSize: 44, letterSpacing: 0 }}
          >
            Secagem rápida.
          </Label>
        </TechBase>
      </DissolveSequence>
      <DissolveSequence
        name="AERO · short 31.537"
        from={5 * fps}
        durationInFrames={2 * fps}
      >
        <Canvas light>
          <Label
            color={palette.navy}
            style={{ fontSize: 38, letterSpacing: 2 }}
          >
            TECNOLOGIA PARA VESTIR
          </Label>
          <Photo
            src="aero-running"
            style={{
              left: 515,
              top: 380,
              width: 490,
              height: 1200,
              bottom: "auto",
              right: "auto",
            }}
            position="50% 30%"
            drift={0.025}
          />
          <Heading top={700} size={110} width={410} color={palette.navy}>
            AERO
          </Heading>
          <Rule top={890} />
          <Heading top={1040} size={90} width={450} color={palette.navy}>
            {"MAIS\nRESPIRO.\nMAIS JOGO."}
          </Heading>
          <Label
            top={1680}
            color={palette.navy}
            style={{ fontSize: 44, letterSpacing: 0 }}
          >
            Ventilação ativa no short.
          </Label>
        </Canvas>
      </DissolveSequence>
    </Canvas>
  );
};
