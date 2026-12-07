import { Canvas, Heading, Label, PaceLines } from "../components/Design";
import { palette, fonts } from "../styles/theme";
import {
  CanvasImage,
  Easing,
  staticFile,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { clamp } from "../animations/motion";
export const Closing = () => {
  const frame = Math.min(useCurrentFrame(), 45);
  return (
    <Canvas>
      <PaceLines stop={45} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 35%,#17334D 0%,transparent 70%)",
        }}
      />
      <Interactive.Div
        name="Aniversário"
        style={{
          position: "absolute",
          left: 135,
          top: 302,
          width: 810,
          textAlign: "center",
          fontFamily: fonts.display,
          fontSize: 390,
          lineHeight: 1,
          color: palette.paleGold,
          scale: interpolate(frame, [0, 30], [0.92, 1], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          }),
        }}
      >
        53
      </Interactive.Div>
      <Label
        top={717}
        left={135}
        style={{
          width: 810,
          textAlign: "center",
          fontSize: 52,
          letterSpacing: 12,
          paddingLeft: 12,
          boxSizing: "border-box",
        }}
      >
        ANOS
      </Label>
      <Label
        top={812}
        left={135}
        style={{
          width: 810,
          textAlign: "center",
          fontSize: 40,
          letterSpacing: 5,
          paddingLeft: 5,
          boxSizing: "border-box",
        }}
        color={palette.paleGold}
      >
        1973 — 2026
      </Label>
      <CanvasImage
        src={staticFile("assets/logos/elite-oficial-centralizado.png")}
        style={{
          position: "absolute",
          left: 189,
          top: 992,
          width: 700,
          height: "auto",
          opacity: interpolate(frame, [0, 30], [0, 1], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          }),
        }}
      />
      <Label
        top={1342}
        left={135}
        style={{
          width: 810,
          textAlign: "center",
          fontSize: 38,
          letterSpacing: 2,
          paddingLeft: 2,
          boxSizing: "border-box",
        }}
      >
        TECNOLOGIA PARA VESTIR
      </Label>
      <Heading left={134} top={1472} size={80} style={{ textAlign: "center" }}>
        {"HISTÓRIA EM MOVIMENTO."}
      </Heading>
    </Canvas>
  );
};
