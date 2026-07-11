import { defineConfig, presetWind4 } from 'unocss'

// presetTachyons is unavailable in UnoCSS v66 (see design.md substitution).
// presetWind4 supplies the utility layer; the mockup's bespoke rules live in
// src/styles/global.css. Theme tokens mirror the mockup's custom properties.
export default defineConfig({
  presets: [presetWind4()],
  theme: {
    colors: {
      paper: '#FFFDF9',
      ink: '#211A14',
      orange: '#F05A19',
      haze: '#7A6E62',
    },
  },
})
