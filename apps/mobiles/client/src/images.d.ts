interface ImportMeta {
  env: { VITE_GOOGLE_MAPS_KEY?: string };
}
// Metro and Vite both turn an imported picture into something <Image source> accepts.
declare module '*.jpg' {
  import type { ImageSourcePropType } from 'react-native';
  const source: ImageSourcePropType;
  export default source;
}
declare module '*.webp' {
  import type { ImageSourcePropType } from 'react-native';
  const source: ImageSourcePropType;
  export default source;
}
