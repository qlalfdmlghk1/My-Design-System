import React from 'react';
import './Button.scss';

export interface ButtonProps {
  label?: string;
  type?: 'solid' | 'subtle' | 'outline' | 'ghost';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  color?: 'primary' | 'gray' | 'red';
  state?: 'default' | 'hover' | 'active' | 'disabled';
  width?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  type = 'solid',
  size = 'sm',
  color = 'primary',
  state = 'default',
  width,
  leftIcon,
  rightIcon,
  onClick
}) => {
  const getClasses = () => {
    return [
      'btn',
      `btn--${type}`,
      `btn--${size}`,
      `btn--${color}`,
      state !== 'default' ? `is-${state}` : '',
      !label && (leftIcon || rightIcon) ? 'btn--icon-only' : ''
    ].filter(Boolean).join(' ');
  };

  return (
    <button
      className={getClasses()}
      disabled={state === 'disabled'}
      onClick={onClick}
      style={width ? { width } : undefined}>
      {leftIcon && <span className="btn__icon btn__icon--left">{leftIcon}</span>}
      {label && <span className="btn__label">{label}</span>}
      {rightIcon && <span className="btn__icon btn__icon--right">{rightIcon}</span>}
    </button>
  );
};
