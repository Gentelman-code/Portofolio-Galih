import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface SplitTextOptions {
  type?: 'chars' | 'words' | 'chars,words';
  triggerOnScroll?: boolean;
  stagger?: number;
  duration?: number;
  y?: number;
  start?: string;
  delay?: number;

  /** Cache split results on element to avoid repeated SplitText() overhead */
  cache?: boolean;

  /** Max number of split elements to animate (performance guard) */
  maxElements?: number;

  /** Skip splitting on smaller screens to reduce overhead */
  skipOnSmall?: boolean;
  smallWidthBreakpoint?: number;
}

type CachedSplit = {
  split: SplitText;
  chars?: HTMLElement[];
  words?: HTMLElement[];
  type: string;
  elementCount: number;
};

export function useSplitText<T extends HTMLElement>(options: SplitTextOptions = {}) {
  const ref = useRef<T>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !ref.current) return;

    const {
      type = 'chars',
      triggerOnScroll = true,
      stagger = 0.03,
      duration = 0.8,
      y = 60,
      start = 'top 85%',
      delay = 0,
      cache = true,
      maxElements = 180,
      skipOnSmall = true,
      smallWidthBreakpoint = 768,
    } = options;

    if (skipOnSmall && window.innerWidth < smallWidthBreakpoint) {
      // Performance guard for heavy pages on mobile/tablet
      return;
    }

    const el = ref.current;

    // Cache split instance so we don't split multiple times for the same element.
    const cacheKey = '__gsap_splittext_cache__';
    const cacheMap = (el as unknown as { [k: string]: unknown })[cacheKey] as
      | Record<string, CachedSplit>
      | undefined;

    const cacheForEl = cacheMap ?? ({} as Record<string, CachedSplit>);
    (el as unknown as { [k: string]: unknown })[cacheKey] = cacheForEl;

    const splitCacheId = `${type}`;

    let split: SplitText;
    let elements: HTMLElement[];

    const cached = cacheForEl[splitCacheId];
    if (cached) {
      split = cached.split;
      elements = type === 'words' ? cached.words ?? [] : cached.chars ?? [];
    } else {
      split = new SplitText(el, { type });
      const rawElements = type === 'words' ? split.words : split.chars;
      // SplitText returns arrays-like objects; normalize to real array.
      elements = Array.from(rawElements) as HTMLElement[];
      cacheForEl[splitCacheId] = {
        split,
        type,
        elementCount: elements.length,
        chars: type === 'words' ? undefined : elements,
        words: type === 'words' ? elements : undefined,
      };
    }

    if (!elements.length) return;

    const limitedElements = elements.slice(0, Math.max(0, maxElements));

    const ctx = gsap.context(() => {
      gsap.from(limitedElements, {
        y,
        opacity: 0,
        duration,
        stagger,
        delay,
        ease: 'power3.out',
        scrollTrigger: triggerOnScroll
          ? {
              trigger: el,
              start,
              toggleActions: 'play none none none',
            }
          : undefined,
      });
    }, ref);

    return () => {
      ctx.revert();
      // Only revert split instance if we didn't cache it.
      if (!cache) {
        split.revert();
      }
    };
  }, [
    prefersReduced,
    options.type,
    options.triggerOnScroll,
    options.stagger,
    options.duration,
    options.y,
    options.start,
    options.delay,
    options.cache,
    options.maxElements,
    options.skipOnSmall,
    options.smallWidthBreakpoint,
  ]);

  return ref;
}

