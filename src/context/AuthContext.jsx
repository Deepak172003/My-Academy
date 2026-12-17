import { createContext, useContext, useState } from 'react';
import { api } from '../api/client.js';
const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
  async function login(email, password, role) {
    const { token, user } = await api.login({ email, password, role });
    localStorage.setItem('token', token); localStorage.setItem('user', JSON.stringify(user)); setUser(user);
    return user;
  }
  function logout() { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null); }
  return <Ctx.Provider value={{ user, login, logout }}>{children}</Ctx.Provider>;
}
