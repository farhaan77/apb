'use client';
import type { ImageLoaderProps } from 'next/image';
// Deterministic, build-time image optimization for portable static hosting.
export default function imageLoader({ src, width }: ImageLoaderProps) {
  if (!src.startsWith('/images/') || src.endsWith('.svg')) return src;
  const name = src.split('/').pop()!.replace(/\.[^.]+$/, '');
  const size = width <= 640 ? 640 : width <= 1200 ? 1200 : 1920;
  return `/images/optimized/${name}-${size}.webp`;
}
