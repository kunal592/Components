import React, { createContext, useContext, useState, useCallback } from 'react';
import './Toast.css';

const ToastContext = createContext({ push: () => {} });
export function useToast(){ return useContext(ToastContext); }

export default function Toast({ children }){
  const [toasts, setToasts] = useState([]);
  const push = useCallback((t)=>{
    const id = Math.random().toString(36).slice(2);
    const toast = { id, title: t.title || 'Notification', description: t.description || '', type: t.type || 'success' };
    setToasts((prev)=> [...prev, toast]);
    setTimeout(()=> dismiss(id), 3000);
  },[]);
  const dismiss = useCallback((id)=> setToasts((prev)=> prev.filter(t=> t.id !== id)),[]);

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="toast-wrap">
        {toasts.map(t=> (
          <div className={`toast ${t.type}`} key={t.id} onClick={()=>dismiss(t.id)}>
            <strong>{t.title}</strong>
            {t.description && <div className="desc">{t.description}</div>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
