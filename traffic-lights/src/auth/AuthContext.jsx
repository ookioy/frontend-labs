import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const MOCK_USERS = [
  {
    id: "student",
    username: "student",
    password: "traffic",
    name: "Student",
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const isAuthenticated = user !== null;

  const login = ({ username, password }) => {
    const matchedUser = MOCK_USERS.find(
      (candidate) =>
        candidate.username === username && candidate.password === password,
    );

    if (!matchedUser) return false;

    setUser({
      id: matchedUser.id,
      name: matchedUser.name,
    });
    return true;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
