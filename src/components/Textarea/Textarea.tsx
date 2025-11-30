import React, { useState, useRef } from 'react';
import './Textarea.scss';

export interface TextareaProps {
  label?: string;
  state?: 'default' | 'error';
  disabled?: boolean;
  placeholder?: string;
  description?: string;
  maxlength?: number;
  value?: string;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  width?: string;
  minHeight?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  state = 'default',
  disabled = false,
  placeholder = '',
  description,
  maxlength,
  value,
  onChange,
  onFocus,
  onBlur,
  width,
  minHeight = '100px'
}) => {
  // 제어 컴포넌트 여부 확인
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 제어 컴포넌트면 value prop 사용, 아니면 내부 상태 사용
  const currentValue = isControlled ? value : internalValue;

  // charCount는 currentValue로부터 직접 계산
  const charCount = currentValue?.length || 0;

  const currentState = () => {
    if (disabled) return 'disabled';
    if (isFocused) return 'focused';
    if (state === 'error') return 'error';
    return 'default';
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    let newValue = e.target.value;

    // maxlength 제한 적용 (한글 입력 포함)
    if (maxlength && newValue.length > maxlength) {
      newValue = newValue.slice(0, maxlength);
      // DOM 동기화
      if (textareaRef.current) {
        textareaRef.current.value = newValue;
      }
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

  return (
    <div
      className="textarea-wrapper"
      style={width ? { width } : undefined}>
      {label && <label className="textarea__label">{label}</label>}

      <textarea
        ref={textareaRef}
        className={`textarea textarea--${currentState()}`}
        value={currentValue}
        placeholder={placeholder}
        disabled={disabled}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        style={{ minHeight }}
      />

      {(description || maxlength) && (
        <div
          className={`textarea__footer ${
            !description && maxlength ? 'textarea__footer--right' : ''
          }`}>
          {description && (
            <span
              className={`textarea__description ${
                state === 'error' ? 'textarea__description--error' : ''
              }`}>
              {description}
            </span>
          )}
          {maxlength && (
            <span className="textarea__counter">
              <span className="textarea__counter-current">{charCount}</span>
              <span className="textarea__counter-separator">/</span>
              <span className="textarea__counter-max">{maxlength}</span>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
