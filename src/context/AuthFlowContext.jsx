import { createContext, useContext, useState, useCallback, useRef } from 'react';

const AuthFlowContext = createContext(null);

export function AuthFlowProvider({ children }) {
  const [user, setUser] = useState(null);
  const [otpContext, setOtpContext] = useState({
    flow: 'reset', // 'reset' | 'signup'
    method: 'phone', // 'phone' | 'email'
    contact: '+966 50 123 4567',
    pendingUser: null,
  });
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, icon = 'info') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, icon });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  const signInAsGuest = useCallback(() => {
    setUser({ name: 'Guest Shopper', contact: 'Guest Mode', isGuest: true });
  }, []);

  const signInUser = useCallback((userData) => {
    setUser({
      name: userData.name || 'E-Shop Member',
      contact: userData.contact || '',
      isGuest: false,
    });
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthFlowContext.Provider
      value={{
        user,
        otpContext,
        setOtpContext,
        signInAsGuest,
        signInUser,
        signOut,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AuthFlowContext.Provider>
  );
}

export function useAuthFlow() {
  const ctx = useContext(AuthFlowContext);
  if (!ctx) throw new Error('useAuthFlow must be used inside AuthFlowProvider');
  return ctx;
}
