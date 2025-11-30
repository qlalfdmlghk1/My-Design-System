import React from 'react';
import type { ToastType } from '../../shared/types/toast';
import { ToastMap } from '../../shared/constants/toast';
import './Toast.scss';

export interface ToastProps {
  id: string;
  type: ToastType;
  title: string;
  description: string;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ type, title, description, onClose }) => {
  const config = ToastMap[type];

  return (
    <aside
      className="toast"
      style={{
        backgroundColor: config.backgroundColor,
        border: `1px solid ${config.borderColor}`
      }}>
      <div className="toast__content">
        <div
          className="toast__icon"
          style={{ color: config.titleColor }}>
          {config.iconName}
        </div>
        <div className="toast__text">
          <h1
            className="toast__title"
            style={{ color: config.titleColor }}>
            {title}
          </h1>
          <p className="toast__description">{description}</p>
        </div>
        <button
          className="toast__close"
          onClick={onClose}
          aria-label="Close toast">
          ✕
        </button>
      </div>
    </aside>
  );
};
