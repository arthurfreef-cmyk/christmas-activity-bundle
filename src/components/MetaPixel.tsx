import { useEffect } from 'react';
import { subscribeMetaPixel } from '@/lib/meta-pixel';

export function MetaPixel() {
  useEffect(subscribeMetaPixel, []);
  return null;
}