import React from 'react';
import * as PhosphorIcons from '@phosphor-icons/react';

/**
 * Icon component — renders any Phosphor icon by name.
 *
 * @param name     - Icon name (e.g. "House", "ArrowRight"). Case-sensitive.
 * @param size     - Icon size in px or CSS value. Default: 24.
 * @param weight   - Stroke weight. Default: "regular".
 * @param color    - CSS color. Default: "currentColor".
 * @param mirrored - Flip the icon horizontally. Default: false.
 */

type IconWeight = 'thin' | 'light' | 'regular' | 'bold' | 'fill' | 'duotone';

interface IconProps {
  name: string;
  size?: number | string;
  weight?: IconWeight;
  color?: string;
  mirrored?: boolean;
  [key: string]: unknown;
}

export default function Icon({ name, size = 24, weight = 'regular', color = 'currentColor', mirrored = false, ...props }: IconProps) {
  const IconComponent = (PhosphorIcons as Record<string, React.ComponentType<{ size?: number | string; weight?: IconWeight; color?: string; mirrored?: boolean; [key: string]: unknown }>>)[`${name}Icon`];
  if (!IconComponent) return null;
  return <IconComponent size={size} weight={weight} color={color} mirrored={mirrored} {...props} />;
}
