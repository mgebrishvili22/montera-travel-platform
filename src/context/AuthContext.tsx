import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserSession, AuthRole } from '../types';
import { setAuthToken, setOnUnauthorized, api } from '../services/api';

interface AuthContextType {
  session: UserSession | null;
  role: AuthRole | null;
  isAuthenticated: boolean;
  loginUser: (session: UserSession) => void;
  loginOperator: (session: UserSession) => void;
  loginBusiness: (session: UserSession) => void;
  logout: () => void;
  promptSwitchRole: (targetRole: AuthRole) => void;
  switchTargetRole: AuthRole | null;
  cancelSwitchRole: () => void;
  confirmSwitchRole: () => void;
  loginAsDemoUser: () => void;
  loginAsDemoOperator: () => void;
  loginAsDemoBusiness: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Store session in memory; we also persist minimal non-sensitive metadata for convenience,
  // while access token remains strictly in-memory per brief
  const [session, setSession] = useState<UserSession | null>(() => {
    // Start with a demo guest user by default so user can test immediately
    const token = 'guest_init_jwt_' + Math.random().toString(36).slice(2);
    setAuthToken(token);
    return {
      token,
      userId: 'usr_guest_demo',
      displayName: 'Alexandre Javakhishvili',
      email: 'alex@adventures.ge',
      role: 'User',
    };
  });

  const [switchTargetRole, setSwitchTargetRole] = useState<AuthRole | null>(null);

  useEffect(() => {
    setOnUnauthorized(() => {
      logout();
    });
  }, []);

  const loginUser = (newSession: UserSession) => {
    setAuthToken(newSession.token);
    setSession(newSession);
  };

  const loginOperator = (newSession: UserSession) => {
    setAuthToken(newSession.token);
    setSession(newSession);
  };

  const loginBusiness = (newSession: UserSession) => {
    setAuthToken(newSession.token);
    setSession(newSession);
  };

  const logout = () => {
    setAuthToken(null);
    setSession(null);
  };

  const promptSwitchRole = (targetRole: AuthRole) => {
    if (!session || session.role === targetRole) {
      return;
    }
    setSwitchTargetRole(targetRole);
  };

  const cancelSwitchRole = () => {
    setSwitchTargetRole(null);
  };

  const confirmSwitchRole = () => {
    const target = switchTargetRole;
    logout();
    setSwitchTargetRole(null);
    if (target === 'Operator') {
      loginAsDemoOperator();
    } else if (target === 'Business') {
      loginAsDemoBusiness();
    } else {
      loginAsDemoUser();
    }
  };

  const loginAsDemoUser = () => {
    const token = 'demo_user_token_' + Date.now();
    setAuthToken(token);
    setSession({
      token,
      userId: 'usr_guest_demo',
      displayName: 'Alexandre Javakhishvili',
      email: 'alex@adventures.ge',
      role: 'User',
    });
  };

  const loginAsDemoOperator = () => {
    const token = 'demo_operator_token_' + Date.now();
    setAuthToken(token);
    setSession({
      token,
      userId: 'op_caucasus_trail',
      displayName: 'Caucasus Alpine Guides',
      email: 'guide@caucasus-trails.com',
      role: 'Operator',
      isVerified: true,
    });
  };

  const loginAsDemoBusiness = () => {
    const token = 'demo_business_token_' + Date.now();
    setAuthToken(token);
    setSession({
      token,
      userId: 'op_kartli_gastronomy',
      displayName: 'Château Mukhrani',
      email: 'cellar@mukhrani.ge',
      role: 'Business',
      isVerified: true,
    });
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        role: session?.role || null,
        isAuthenticated: !!session,
        loginUser,
        loginOperator,
        loginBusiness,
        logout,
        promptSwitchRole,
        switchTargetRole,
        cancelSwitchRole,
        confirmSwitchRole,
        loginAsDemoUser,
        loginAsDemoOperator,
        loginAsDemoBusiness,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
