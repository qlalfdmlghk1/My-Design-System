import type { ToastType, ToastConfig } from '../types/toast';

export const ToastMap: Record<ToastType, ToastConfig> = {
  success: {
    iconName: '✓',
    backgroundColor: 'var(--colors-green-100)',
    borderColor: 'var(--colors-green-400)',
    titleColor: 'var(--colors-green-700)'
  },
  error: {
    iconName: '✕',
    backgroundColor: 'var(--colors-sub-error-100)',
    borderColor: 'var(--colors-sub-error-400)',
    titleColor: 'var(--colors-sub-error-700)'
  },
  warning: {
    iconName: '!',
    backgroundColor: 'var(--colors-yellow-100)',
    borderColor: 'var(--colors-yellow-400)',
    titleColor: 'var(--colors-yellow-700)'
  },
  info: {
    iconName: 'i',
    backgroundColor: 'var(--colors-sub-info-100)',
    borderColor: 'var(--colors-sub-info-400)',
    titleColor: 'var(--colors-sub-info-700)'
  }
};
