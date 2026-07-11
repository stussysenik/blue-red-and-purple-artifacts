/// <reference types="svelte" />
/// <reference types="vite/client" />

// vite-imagetools `as=picture` output (v10 ships no client types).
type ImagetoolsPicture = {
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}

declare module '*&as=picture' {
  const value: ImagetoolsPicture
  export default value
}
declare module '*?as=picture' {
  const value: ImagetoolsPicture
  export default value
}
