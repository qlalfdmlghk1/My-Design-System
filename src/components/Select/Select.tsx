import React, { useState, useRef, useEffect, useCallback } from 'react';
import './Select.scss';

export interface SelectOption {
  label: string;
  value: string | number;
  children?: SelectOption[];
}

export interface SelectProps {
  label?: string;
  options: SelectOption[];
  value?: string | number | null;
  onChange?: (value: string | number) => void;
  size?: 'small' | 'normal' | 'large';
  width?: string;
  invalid?: boolean;
  disabled?: boolean;
  placeholder?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  value = null,
  onChange,
  size = 'normal',
  width = '160px',
  invalid = false,
  disabled = false,
  placeholder = 'Select...'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSecondDepthOpen, setIsSecondDepthOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [focusedChildIndex, setFocusedChildIndex] = useState(-1);
  const [activeParentValue, setActiveParentValue] = useState<string | number | null>(null);
  const [secondDepthTop, setSecondDepthTop] = useState('0px');
  const [showTooltip, setShowTooltip] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef<HTMLUListElement>(null);
  const selectedTextRef = useRef<HTMLSpanElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverTimerRef = useRef<number | null>(null);

  // ─── 표시할 레이블 계산 ────────────────────────────────────
  const displayLabel = (() => {
    if ((value === null || value === '') && placeholder) {
      return placeholder;
    }

    // 1depth에서 먼저 찾기
    let found = options.find((opt) => opt.value === value);
    if (found) return found.label;

    // 2depth에서 찾기
    for (const parent of options) {
      if (parent.children) {
        found = parent.children.find((child) => child.value === value);
        if (found) return found.label;
      }
    }

    return '';
  })();

  // ─── 선택된 2depth 아이템의 부모 찾기 ──────────────────────
  const selectedParentValue = (() => {
    if (!value) return null;

    for (const parent of options) {
      if (parent.children) {
        const found = parent.children.find((child) => child.value === value);
        if (found) return parent.value;
      }
    }

    return null;
  })();

  // ─── Dropdown 관리 ─────────────────────────────────────────
  const toggleDropdown = () => {
    if (disabled) return;
    setIsOpen(!isOpen);
  };

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setIsSecondDepthOpen(false);
    setFocusedIndex(-1);
    setFocusedChildIndex(-1);
    setActiveParentValue(null);
  }, []);

  const closeSecondDepth = () => {
    setIsSecondDepthOpen(false);
    setFocusedChildIndex(-1);
    setActiveParentValue(null);
  };

  // ─── Timer 관리 ────────────────────────────────────────────
  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const cancelHoverTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  // ─── 옵션 선택 ─────────────────────────────────────────────
  const selectOption = (option: SelectOption) => {
    onChange?.(option.value);
    closeDropdown();
    wrapperRef.current?.focus();
  };

  // ─── Parent 옵션 핸들러 ────────────────────────────────────
  const handleParentClick = (option: SelectOption, index: number) => {
    if (option.children && option.children.length > 0) {
      openSecondDepthDropdown(option, index);
    } else {
      selectOption(option);
    }
  };

  const handleParentHover = (option: SelectOption, index: number) => {
    cancelHoverTimer();

    if (option.children && option.children.length > 0) {
      hoverTimerRef.current = setTimeout(() => {
        openSecondDepthDropdown(option, index);
      }, 200);
    } else {
      closeSecondDepth();
    }
  };

  // ─── Second Depth 관리 ─────────────────────────────────────
  const openSecondDepthDropdown = (parent: SelectOption, index: number) => {
    setActiveParentValue(parent.value);
    setIsSecondDepthOpen(true);
    setFocusedChildIndex(-1);

    const optionHeight = size === 'small' ? 32 : size === 'large' ? 40 : 36;
    const topOffset = index * optionHeight + 4;
    setSecondDepthTop(`${topOffset}px`);
  };

  const getActiveParentChildren = (): SelectOption[] => {
    if (!activeParentValue) return [];
    const parent = options.find((opt) => opt.value === activeParentValue);
    return parent?.children || [];
  };

  // ─── 키보드 네비게이션 ─────────────────────────────────────
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    if (!isOpen) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        setIsOpen(true);
        setFocusedIndex(0);
      }
      return;
    }

    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        if (isSecondDepthOpen) {
          closeSecondDepth();
        } else {
          closeDropdown();
        }
        break;

      case 'ArrowDown':
        e.preventDefault();
        if (isSecondDepthOpen) {
          navigateChild(1);
        } else {
          navigateParent(1);
        }
        break;

      case 'ArrowUp':
        e.preventDefault();
        if (isSecondDepthOpen) {
          navigateChild(-1);
        } else {
          navigateParent(-1);
        }
        break;

      case 'ArrowRight':
        e.preventDefault();
        if (!isSecondDepthOpen && focusedIndex >= 0) {
          const option = options[focusedIndex];
          if (option?.children && option.children.length > 0) {
            handleParentClick(option, focusedIndex);
            setFocusedChildIndex(0);
          }
        }
        break;

      case 'ArrowLeft':
        e.preventDefault();
        if (isSecondDepthOpen) {
          closeSecondDepth();
        }
        break;

      case 'Enter':
      case ' ':
        e.preventDefault();
        if (isSecondDepthOpen) {
          selectChildOption();
        } else {
          selectParentOption();
        }
        break;

      case 'Tab':
        closeDropdown();
        break;
    }
  };

  const navigateParent = (direction: number) => {
    const maxIndex = options.length - 1;
    let newIndex = focusedIndex + direction;

    if (newIndex < 0) {
      newIndex = maxIndex;
    } else if (newIndex > maxIndex) {
      newIndex = 0;
    }

    setFocusedIndex(newIndex);
  };

  const navigateChild = (direction: number) => {
    const children = getActiveParentChildren();
    const maxIndex = children.length - 1;
    let newIndex = focusedChildIndex + direction;

    if (newIndex < 0) {
      newIndex = maxIndex;
    } else if (newIndex > maxIndex) {
      newIndex = 0;
    }

    setFocusedChildIndex(newIndex);
  };

  const selectParentOption = () => {
    if (focusedIndex >= 0 && focusedIndex < options.length) {
      const option = options[focusedIndex];
      handleParentClick(option, focusedIndex);
    }
  };

  const selectChildOption = () => {
    const children = getActiveParentChildren();
    if (focusedChildIndex >= 0 && focusedChildIndex < children.length) {
      const child = children[focusedChildIndex];
      selectOption(child);
    }
  };

  // ─── Tooltip 관리 ──────────────────────────────────────────
  const handleTextHover = () => {
    if (displayLabel === placeholder || !selectedTextRef.current) return;

    const element = selectedTextRef.current;
    const isOverflowing = element.scrollWidth > element.clientWidth;
    setShowTooltip(isOverflowing);
  };

  // ─── 외부 클릭 감지 ────────────────────────────────────────
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        closeDropdown();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, closeDropdown]);

  // ─── Cleanup timers ────────────────────────────────────────
  useEffect(() => {
    return () => {
      cancelCloseTimer();
      cancelHoverTimer();
    };
  }, []);

  // ─── 사이즈 클래스 ─────────────────────────────────────────
  const sizeClass = `select--${size}`;

  return (
    <div
      className="select"
      style={{ width }}>
      {/* label */}
      {label && <label className={`select__label ${sizeClass}`}>{label}</label>}

      {/* wrapper */}
      <div
        className={`select__wrapper ${sizeClass}`}
        tabIndex={0}
        onClick={toggleDropdown}
        onKeyDown={handleKeyDown}
        ref={wrapperRef}>
        {/* selected */}
        <div
          className={`select__selected ${sizeClass} ${isOpen ? 'select__selected--open' : ''} ${
            invalid ? 'select__selected--invalid' : ''
          } ${disabled ? 'select__selected--disabled' : ''}`}>
          <span
            className={`select__selected-text ${
              displayLabel === placeholder ? 'select__selected-text--placeholder' : ''
            }`}
            ref={selectedTextRef}
            onMouseEnter={handleTextHover}
            onMouseLeave={() => setShowTooltip(false)}>
            {displayLabel}
          </span>
          <span className="select__arrow-icon">
            <svg
              className="select__arrow-img"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none">
              <path
                d="M4 6L8 10L12 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>

        {/* tooltip */}
        {showTooltip && <div className="select__tooltip">{displayLabel}</div>}

        {/* 1depth options */}
        {isOpen && (
          <div className="select__options-container">
            <ul
              className={`select__options ${sizeClass} ${
                invalid ? 'select__options--invalid' : ''
              }`}
              ref={optionsRef}
              onMouseLeave={() => {
                cancelCloseTimer();
                closeTimerRef.current = setTimeout(closeDropdown, 300);
              }}
              onMouseEnter={cancelCloseTimer}>
              {options.map((opt, idx) => (
                <li
                  key={opt.value}
                  className={`select__option ${
                    opt.children && opt.children.length > 0
                      ? selectedParentValue === opt.value
                        ? 'select__option--selected'
                        : ''
                      : opt.value === value
                      ? 'select__option--selected'
                      : ''
                  } ${idx === focusedIndex ? 'select__option--focused' : ''} ${
                    opt.children && opt.children.length > 0 ? 'select__option--has-children' : ''
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleParentClick(opt, idx);
                  }}
                  onMouseEnter={() => {
                    setFocusedIndex(idx);
                    handleParentHover(opt, idx);
                  }}
                  onMouseLeave={cancelHoverTimer}>
                  <span className="select__option-label">{opt.label}</span>
                  {opt.children && opt.children.length > 0 && (
                    <svg
                      className="select__option-arrow"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none">
                      <path
                        d="M6 12L10 8L6 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </li>
              ))}
            </ul>

            {/* 2depth options */}
            {isSecondDepthOpen && activeParentValue && (
              <ul
                className={`select__options-second-depth ${sizeClass}`}
                style={{ top: secondDepthTop }}
                onMouseEnter={cancelCloseTimer}
                onMouseLeave={() => {
                  cancelCloseTimer();
                  closeTimerRef.current = setTimeout(closeSecondDepth, 300);
                }}>
                {getActiveParentChildren().map((child, childIdx) => (
                  <li
                    key={child.value}
                    className={`select__option-child ${
                      child.value === value ? 'select__option-child--selected' : ''
                    } ${childIdx === focusedChildIndex ? 'select__option-child--focused' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      selectOption(child);
                    }}
                    onMouseEnter={() => setFocusedChildIndex(childIdx)}>
                    <span className="select__option-child-label">{child.label}</span>
                    {child.value === value && (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none">
                        <circle
                          cx="8"
                          cy="8"
                          r="3"
                          fill="currentColor"
                        />
                      </svg>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
