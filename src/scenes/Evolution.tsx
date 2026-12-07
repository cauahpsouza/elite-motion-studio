import { Canvas, Heading, Label, Photo, Rule } from "../components/Design";
import { palette } from "../styles/theme";
export const Evolution = () => (
  <Canvas>
    <Photo
      src="evolucao-externa"
      style={{ top: 0, height: 1320 }}
      position="50% 30%"
    />
    <div
      style={{
        position: "absolute",
        top: 1250,
        width: 1080,
        height: 670,
        background: palette.navy,
        clipPath: "polygon(0 8%,100% 0,100% 100%,0 100%)",
      }}
    />
    <Label
      top={1310}
      style={{
        backgroundColor: palette.navy,
        padding: "14px 18px",
        fontSize: 36,
      }}
    >
      TRADIÇÃO BRASILEIRA
    </Label>
    <Rule top={1390} />
    <Heading top={1425} size={103}>
      {"EVOLUÇÃO\nQUE NUNCA PARA."}
    </Heading>
  </Canvas>
);
