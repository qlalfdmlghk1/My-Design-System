export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  title: string;
  description: string;
}

export interface ToastConfig {
  iconName: string;
  backgroundColor: string;
  borderColor: string;
  titleColor: string;
}
