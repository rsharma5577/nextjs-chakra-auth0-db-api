// theme.js
import { defineConfig, defaultConfig, createSystem } from "@chakra-ui/react";

// Claro theme configuration
const claroTheme = {
  tokens: {
    colors: {
      brand: {
        50: { value: "#e6f2ff" },
        100: { value: "#e6f2ff" },
        200: { value: "#bfdeff" },
        300: { value: "#99caff" },
        500: { value: "#f2707e" },
        600: { value: "#d95a65" },
        700: { value: "#d95a65" },
        800: { value: "#d95a65" },
        900: { value: "#d95a65" },
        950: { value: "#001a33" },
      },
    },
  },
  semanticTokens: {
    colors: {
      brand: {
        solid: { value: "{colors.brand.500}" },
        contrast: { value: "{colors.brand.100}" },
        fg: { value: "{colors.brand.700}" },
        muted: { value: "{colors.brand.100}" },
        subtle: { value: "{colors.brand.200}" },
        emphasized: { value: "{colors.brand.300}" },
        focusRing: { value: "{colors.brand.500}" },
      },
    },
  },
};

const claroConfig = defineConfig({
  globalCss: {
    html: {
      colorPalette: "brand",
    },
  },
  theme: claroTheme,
});

export const system = createSystem(defaultConfig, claroConfig);
