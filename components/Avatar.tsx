import type { ReactNode } from 'react';

// TODO: Implement Avatar
//
// Token pipeline (non-interactive display — no priority pipeline):
//   Set data-style + data-{substyle} on the wrapper to pick the color family.
//   Set data-size to activate size tokens.
//
// Key tokens to consume:
//   --surface-01              background fill
//   --content-04              icon / initial foreground
//   --border-04               border color
//   --border-width-sm         border thickness
//   --rounded-full            circle border-radius
//   --rounded-2xs/xs/sm/base  square border-radius (scales with size)
//   --size-avatar             width and height
//   --size-avatar-initial     font-size for initial letter variant

interface AvatarProps {
  /** Content type: image, initials, or fallback icon */
  type?:          'image' | 'initial' | 'icon';
  /** Image URL — only used when type="image" */
  src?:           string;
  alt?:           string;
  /** Up to two characters shown in the initial variant */
  initialLetter?: string;
  size?:          'sm' | 'base' | 'lg' | 'xl';
  shape?:         'circle' | 'square';
  /** Drives data-style → which color family resolves */
  colorStyle?:    'grey' | 'cta' | 'brand' | 'alert';
  children?:      ReactNode;
  className?:     string;
}

export default function Avatar(_props: AvatarProps): null {
  return null;
}
