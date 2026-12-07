import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Local files, awaited by Remotion's font loader before frame capture.
void loadFont({
  family: "Barlow Condensed",
  url: staticFile("assets/fontes/BarlowCondensed-Bold.ttf"),
  weight: "700",
});
void loadFont({
  family: "Inter",
  url: staticFile("assets/fontes/Inter.ttf"),
  weight: "100 900",
});
