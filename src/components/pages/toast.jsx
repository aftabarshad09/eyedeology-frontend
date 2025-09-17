// src/components/pages/ToastContainer.jsx
import React from "react";
import { useShop } from "./shopcontext";
import "../style/toast.css";

export default function ToastContainer() {
  const { toasts, dismissToast } = useShop();

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.type}`}>
          <span>{toast.message}</span>
          <button onClick={() => dismissToast(toast.id)}>×</button>
        </div>
      ))}
    </div>
  );
}
