import React from 'react';
import type { ComponentSize } from '@/shared/types/common';
import type { ChipShape, ChipType, ChipVariant } from '@/shared/types/chip';
import './Chip.scss';

export interface ChipProps {
  text: string;
  size?: ComponentSize;
  shape?: ChipShape;
  type?: ChipType;
  icon?: React.ReactNode;
  variant?: ChipVariant;
  width?: string;
  isHover?: boolean;
}

export const Chip: React.FC<ChipProps> = ({
  text,
  size = 'md',
  shape = 'rounded',
  type = 'hard',
  variant = 'blue',
  icon,
  width = 'auto',
  isHover = false
}) => {
  const getChipClass = () => {
    const classes = [
      'chip',
      `shape-${shape}`,
      `size-${size}`,
      `type-${type}`,
      `variant-${variant}`
    ];
    if (isHover) {
      classes.push('hoverable');
    }
    return classes.join(' ');
  };

  return (
    <div
      className={getChipClass()}
      style={{ width }}
    >
      {icon && <span className="chip-icon">{icon}</span>}
      {text}
    </div>
  );
};
