import 'virtual:uno.css'
// Self-hosted, standards-endorsed pairing (NASA WDS): Source Sans 3 (humanist
// sans, body/UI) + Merriweather (serif, display). latin subset only, weights
// actually used — keeps the payload small so Lighthouse stays high.
import '@fontsource/source-sans-3/latin-400.css'
import '@fontsource/source-sans-3/latin-600.css'
import '@fontsource/source-sans-3/latin-700.css'
import '@fontsource/merriweather/latin-700.css'
import '@fontsource/merriweather/latin-900.css'
import './styles/global.css'
import { mount } from 'svelte'
import App from './App.svelte'

const target = document.getElementById('app')
if (!target) throw new Error('Missing #app mount target')

const app = mount(App, { target })

export default app
