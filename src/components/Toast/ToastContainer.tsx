import React from 'react';
import { createPortal } from 'react-dom';
import { useToast } from '../../shared/contexts/ToastContext';
import { Toast } from './Toast';
import './ToastContainer.scss';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  return createPortal(
    <div className="toast-container">
      <div className="toast-list">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            id={toast.id}
            type={toast.type}
            title={toast.title}
            description={toast.description}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>,
    document.body
  );
};
