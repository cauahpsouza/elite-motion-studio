import {
  Canvas,
  Heading,
  Label,
  Logo,
  Photo,
  Rule,
} from "../components/Design";
import { palette, fonts } from "../styles/theme";
import { Interactive, interpolate, useCurrentFrame } from "remotion";
import { clamp } from "../animations/motion";
export const Opening = () => {
  const frame = useCurrentFrame();
  return (
    <Canvas>
      <Photo
        src="fitness-roxo"
        style={{ height: 1070 }}
        position="50% 35%"
        drift={0.035}
      />
      <div
        style={{
          position: "absolute",
          top: 1030,
          width: 1080,
          height: 890,
          background: palette.navy,
          clipPath: "polygon(0 5%,100% 0,100% 100%,0 100%)",
        }}
      />
      <Logo style={{ left: 90, top: 220, width: 240 }} />
      <Interactive.Div
        name="53 anos"
        style={{
          position: "absolute",
          left: 90,
          top: 1110,
          fontFamily: fonts.display,
          fontSize: 300,
          lineHeight: 0.9,
          color: palette.paleGold,
          scale: interpolate(frame, [0, 12], [0.9, 1], clamp),
        }}
      >
        53
      </Interactive.Div>
      <Label top={1160} left={405} style={{ fontSize: 52, letterSpacing: 8 }}>
        ANOS
      </Label>
      <Label
        top={1250}
        left={405}
        style={{ fontSize: 38, letterSpacing: 2 }}
        color={palette.paleGold}
      >
        1973 — 2026
      </Label>
      <Rule top={1410} />
      <Heading top={1450} size={83}>
        {"HISTÓRIA EM MOVIMENTO."}
      </Heading>
    </Canvas>
  );
};
