import React, { createContext, useContext, useState, useCallback, useRef } from "react";
import { useLocation } from "react-router-dom";
import "../Styles/toast.css";

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const containerRef = useRef(null);

  const { pathname } = useLocation();

  const isIndexPage = pathname === "/"; // index page


  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = "success") => {
    const id = Date.now();

    const newToast = {
      id, message, type,
    };

    setToasts((prev) => [newToast, ...prev]);



    const el = containerRef.current;
    if (!el) return;

    setTimeout(() => el.classList.remove("display-none"), 100);


    // auto remove after 5s
    setTimeout(() => { 
      removeToast(id); 
      el.classList.add('display-none');
    }, 4000);

  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div id="toast-container" ref={containerRef} className={isIndexPage ? "index-toast display-none" : ""}>
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`}>
            <div className="toast-message">{t.message}</div>

            <button className="toast-close-button" onClick={() => removeToast(t.id)}>
              &times;
            </button>

            <div className="toast-progress" />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}