import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const loginAsAdmin = () => {
    setUser({ role: 'admin', name: 'Administrador' });
  };

  const loginAsAirline = () => {
    setUser({ role: 'airline', name: 'American Airlines', airlineId: 1 });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loginAsAdmin, loginAsAirline, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
