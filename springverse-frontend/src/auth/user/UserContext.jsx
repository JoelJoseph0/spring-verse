import { createContext, useContext, useState, useEffect } from "react";
import { registerOrGetUser, getUserById } from "../../services/userService";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("sv_user");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Re-fetch to get fresh XP/level
        getUserById(parsed.id)
          .then((fresh) => { setUser(fresh); })
          .catch(() => { setUser(parsed); })
          .finally(() => setLoading(false));
      } catch {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (username, displayName) => {
    const u = await registerOrGetUser({ username, displayName });
    setUser(u);
    localStorage.setItem("sv_user", JSON.stringify(u));
    return u;
  };

  const refreshUser = async () => {
    if (!user) return;
    const fresh = await getUserById(user.id);
    setUser(fresh);
    localStorage.setItem("sv_user", JSON.stringify(fresh));
    return fresh;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sv_user");
  };

  return (
    <UserContext.Provider value={{ user, setUser, loading, login, logout, refreshUser }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);