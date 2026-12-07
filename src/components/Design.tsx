import React from "react";
import {
  AbsoluteFill,
  Easing,
  Freeze,
  Sequence,
  CanvasImage,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { clamp, settle } from "../animations/motion";
import { fonts, palette } from "../styles/theme";

export const Canvas: React.FC<{
  children: React.ReactNode;
  light?: boolean;
}> = ({ children, light = false }) => (
  <AbsoluteFill
    style={{
      backgroundColor: light ? "#FFFFFF" : palette.ink,
      color: light ? palette.ink : palette.white,
      fontFamily: fonts.body,
      overflow: "hidden",
    }}
  >
    {children}
  </AbsoluteFill>
);

export const Photo: React.FC<{
  src: string;
  style?: React.CSSProperties;
  position?: string;
  drift?: number;
  duration?: number;
  fit?: "cover" | "contain";
}> = ({
  src,
  style,
  position = "50% 35%",
  drift = 0.035,
  duration = 4,
  fit = "cover",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{ position: "absolute", inset: 0, overflow: "hidden", ...style }}
    >
      <CanvasImage
        src={staticFile(
          `assets/produtos/${src.endsWith("-detalhe") ? src + ".png" : src + ".jpeg"}`,
        )}
        style={{
          width: "100%",
          height: "100%",
          objectFit: fit,
          objectPosition: position,
          scale: interpolate(frame, [0, duration * fps], [1 + drift, 1], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          }),
        }}
      />
    </div>
  );
};

export const Logo: React.FC<{
  style?: React.CSSProperties;
  symbol?: boolean;
}> = ({ style, symbol = false }) => (
  <CanvasImage
    src={staticFile(
      `assets/logos/${symbol ? "simbolo-oficial.png" : "elite-oficial.png"}`,
    )}
    style={{
      position: "absolute",
      width: 260,
      height: "auto",
      objectFit: "contain",
      ...style,
    }}
  />
);

export const Shade: React.FC<{ strong?: boolean }> = ({ strong = false }) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg,rgba(7,16,25,.25) 0%,rgba(7,16,25,0) 34%,rgba(7,16,25,.05) 47%,rgba(7,16,25,${strong ? ".70" : ".60"}) 88%,#071019 100%)`,
    }}
  />
);

export const Rule: React.FC<{
  top: number;
  left?: number;
  width?: number;
  color?: string;
  delay?: number;
}> = ({ top, left = 90, width = 110, color = palette.gold, delay = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        height: 6,
        width,
        backgroundColor: color,
        transformOrigin: "left",
        scale: `${interpolate(f, [delay, delay + 16], [0, 1], { ...clamp, easing: settle })} 1`,
      }}
    />
  );
};

export const Heading: React.FC<{
  children: React.ReactNode;
  top: number;
  left?: number;
  size?: number;
  width?: number;
  color?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({
  children,
  top,
  left = 90,
  size = 112,
  width = 810,
  color,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        overflow: "hidden",
        paddingBottom: 12,
      }}
    >
      <Interactive.Div
        name="Título"
        style={{
          fontFamily: fonts.display,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 0.96,
          letterSpacing: -0.8,
          color,
          whiteSpace: "pre-line",
          translate: interpolate(
            frame,
            [delay, delay + 30],
            ["0px 35px", "0px 0px"],
            { ...clamp, easing: Easing.inOut(Easing.cubic) },
          ),
          opacity: interpolate(frame, [delay, delay + 24], [0, 1], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          }),
          ...style,
        }}
      >
        {children}
      </Interactive.Div>
    </div>
  );
};

export const Label: React.FC<{
  children: React.ReactNode;
  top?: number;
  left?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, top = 224, left = 90, color, style }) => (
  <Interactive.Div
    name="Legenda institucional"
    style={{
      position: "absolute",
      left,
      top,
      fontFamily: fonts.body,
      fontWeight: 600,
      fontSize: 40,
      letterSpacing: 3,
      color,
      ...style,
    }}
  >
    {children}
  </Interactive.Div>
);

export const TechIcon: React.FC<{
  id: string;
  left: number;
  top: number;
  width?: number;
  white?: boolean;
}> = ({ id, left, top, width = 170, white = false }) => (
  <CanvasImage
    src={staticFile(`assets/tecnologias/${id}.png`)}
    style={{
      position: "absolute",
      left,
      top,
      width,
      height: "auto",
      objectFit: "contain",
      filter: white ? "brightness(0) invert(1)" : undefined,
    }}
  />
);

export const DiagonalCut: React.FC<{ at: number; color?: string }> = ({
  at,
  color = palette.paper,
}) => {
  const f = useCurrentFrame();
  if (f < at || f > at + 30) return null;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity: 0.12 * Math.sin((Math.PI * (f - at)) / 30),
        translate: `${interpolate(f, [at, at + 30], [-1500, 1500], { ...clamp, easing: Easing.inOut(Easing.cubic) })}px 0`,
        clipPath: "polygon(48% 0,62% 0,38% 100%,24% 100%)",
      }}
    />
  );
};

export const PaceLines: React.FC<{ stop?: number }> = ({ stop = 10000 }) => {
  const frame = Math.min(useCurrentFrame(), stop);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: 0.18 }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 680 + i * 74,
            top: -400 + frame * 0.15,
            height: 2800,
            width: 2,
            backgroundColor: palette.muted,
            rotate: "22deg",
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// Keep the outgoing image underneath the incoming image for a 30-frame feathered diagonal transition.
// Freeze only the outgoing tail so nested shot sequences cannot disappear early.
const DissolveContent: React.FC<{
  children: React.ReactNode;
  duration: number;
  incoming: boolean;
  transparent: boolean;
}> = ({ children, duration, incoming, transparent }) => {
  const frame = useCurrentFrame();
  const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  const edge = interpolate(frame, [0, 30], [-16, 116], ease);
  return (
    <AbsoluteFill
      style={{
        maskImage:
          incoming && !transparent && frame < 30
            ? `linear-gradient(105deg, black ${edge - 12}%, transparent ${edge + 12}%)`
            : undefined,
        opacity:
          (incoming && transparent
            ? interpolate(frame, [0, 30], [0, 1], ease)
            : 1) *
          (transparent
            ? interpolate(frame, [duration, duration + 30], [1, 0], ease)
            : 1),
      }}
    >
      <Freeze frame={Math.min(frame, duration - 1)}>{children}</Freeze>
    </AbsoluteFill>
  );
};
export const DissolveSequence: React.FC<{
  children: React.ReactNode;
  from?: number;
  durationInFrames: number;
  name?: string;
  transparent?: boolean;
}> = ({ children, from = 0, durationInFrames, name, transparent = false }) => (
  <Sequence from={from} durationInFrames={durationInFrames + 30} name={name}>
    <DissolveContent
      duration={durationInFrames}
      incoming={from > 0}
      transparent={transparent}
    >
      {children}
    </DissolveContent>
  </Sequence>
);
