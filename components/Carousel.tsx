import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Carousel
//
// Token pipeline (interactive — priority pipeline for navigation controls):
//   Prev/next buttons: interactiveAttrs({ colorStyle, substyle, priority, theme, semantic, status }).
//   Active dot indicator: toggle pipeline (data-toggle="selected").
//   Inactive dots: data-toggle="unselected".
//   Track / slide area: semantic tokens only.
//
// Key tokens to consume:
//   --surface-priority        active dot and nav button background
//   --border-priority         nav button border
//   --content-priority        nav arrow icon color
//   --surface-01              inactive dot background
//   --surface-00              slide / track background
//   --priority-ring-*         keyboard focus ring on controls

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface CarouselBaseProps {
  slides?:      ReactNode[];
  activeIndex?: number;
  autoPlay?:    boolean;
  interval?:    number;
  showDots?:    boolean;
  showArrows?:  boolean;
  priority?:    'primary' | 'secondary' | 'tertiary';
  theme?:       'light' | 'dark';
  semantic?:    'theme' | 'inverse';
  onChange?:    (index: number) => void;
  children?:    ReactNode;
  className?:   string;
}

type CarouselProps = CarouselBaseProps & StyleContext;

export default function Carousel(_props: CarouselProps): null {
  return null;
}
