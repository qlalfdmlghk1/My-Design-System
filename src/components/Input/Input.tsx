import React, { useState, useRef } from 'react';
import './Input.scss';

export interface InputProps {
  label?: string;
  isLabelEmphasis?: boolean;
  size?: 'sm' | 'md' | 'lg';
  state?: 'default' | 'error';
  disabled?: boolean;
  placeholder?: string;
  type?: 'text' | 'password' | 'email' | 'number' | 'tel';
  value?: string;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  validation?: string;
  width?: string;
  isClear?: boolean;
  maxlength?: number;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  isLabelEmphasis = false,
  size = 'sm',
  state = 'default',
  disabled = false,
  placeholder = '',
  type = 'text',
  value,
  onChange,
  onFocus,
  onBlur,
  validation,
  width,
  isClear = true,
  maxlength,
  leftIcon,
  rightIcon
}) => {
  // 제어 컴포넌트 여부 확인
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // 제어 컴포넌트면 value prop 사용, 아니면 내부 상태 사용
  const currentValue = isControlled ? value : internalValue;

  const currentState = () => {
    if (disabled) return 'disabled';
    if (isFocused) return 'focused';
    if (state === 'error') return 'error';
    return 'default';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value;

    if (maxlength && newValue.length > maxlength) {
      newValue = newValue.slice(0, maxlength);
    }

    // 비제어 컴포넌트인 경우에만 내부 상태 업데이트
    if (!isControlled) {
      setInternalValue(newValue);
    }

    onChange?.(newValue);
  };

  const handleFocus = () => {
    setIsFocused(true);
    onFocus?.();
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  const clearInput = () => {
    if (!isControlled) {
      setInternalValue('');
    }
    onChange?.('');
    inputRef.current?.focus();
  };

  const getInputClasses = () => {
    return [
      'input',
      `input--${size}`,
      `input--${currentState()}`
    ].filter(Boolean).join(' ');
  };

  return (
    <div
      className="input-wrapper"
      style={width ? { width } : undefined}>
      {label && (
        <div className="input__label-container">
          <label className="input__label">{label}</label>
          {isLabelEmphasis && <span className="input__label--emphasis">*</span>}
        </div>
      )}

      <div className={getInputClasses()}>
        {leftIcon && <span className="input__icon input__icon--left">{leftIcon}</span>}

        <input
          ref={inputRef}
          type={type}
          className="input__field"
          value={currentValue}
          placeholder={placeholder}
          disabled={disabled}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          maxLength={maxlength}
        />

        {isFocused && currentValue && isClear && !rightIcon && (
          <button
            className="input__clear-btn"
            onMouseDown={(e) => {
              e.preventDefault();
              clearInput();
            }}
            type="button"
            aria-label="Clear input">
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="currentColor">
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}

        {rightIcon && <span className="input__icon input__icon--right">{rightIcon}</span>}
      </div>

      {validation && (
        <div className="input__footer">
          <span
            className={`input__validation ${
              state === 'error' ? 'input__validation--error' : ''
            }`}>
            {validation}
          </span>
        </div>
      )}
    </div>
  );
};
