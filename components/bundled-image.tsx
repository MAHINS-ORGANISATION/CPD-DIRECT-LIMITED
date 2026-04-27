import { Image, type ImageProps } from 'expo-image';

/**
 * Images packed with the app (`require('@/assets/...')` via `constants/images`).
 * They never use the network — safe for full offline use. Do not pass remote `{ uri }` sources.
 */
export function BundledImage(props: ImageProps) {
  return <Image {...props} cachePolicy="memory" />;
}
