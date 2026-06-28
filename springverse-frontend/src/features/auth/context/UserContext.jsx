import { createContext, useContext, useState, useEffect } from "react";
import { 
  registerOrGetUser, 
  getUserById, 
  handleDailyLogin 
} from "../../../services/apiClient";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("sv_user");

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        getUserById(parsed.id)
          .then((fresh) => {
            setUser(fresh);
            localStorage.setItem("sv_user", JSON.stringify(fresh));
            // Handle daily login check
            checkDailyLogin(fresh.id);
          })
          .catch(() => {
            setUser(parsed);
          })
          .finally(() => setLoading(false));
      } catch {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  const checkDailyLogin = async (userId) => {
    try {
      const loginResponse = await handleDailyLogin(userId);
      
      if (loginResponse.firstLoginToday) {
        // Update user with new data
        setUser(loginResponse.user);
        localStorage.setItem("sv_user", JSON.stringify(loginResponse.user));
        
        // Could trigger notifications here via a custom event or callback
        if (loginResponse.streakIncreased) {
          window.dispatchEvent(new CustomEvent("daily-login", {
            detail: loginResponse
          }));
        }
      }
    } catch (error) {
      console.error("Daily login check failed:", error);
    }
  };

  const login = async (username, displayName) => {
    const userData = await registerOrGetUser({
      username,
      displayName,
      avatarUrl: "",
    });

    setUser(userData);
    localStorage.setItem("sv_user", JSON.stringify(userData));

    // Check daily login after successful registration/login
    checkDailyLogin(userData.id);

    return userData;
  };

  const refreshUser = async () => {
    if (!user) return null;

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
    <UserContext.Provider
      value={{
        user,
        setUser,
        loading,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);