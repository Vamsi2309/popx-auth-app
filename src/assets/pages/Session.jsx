import { createContext, useEffect, useState } from "react";

export const SessionContext = createContext();

export function SessionManager({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUserSession = localStorage.getItem("user");

    if (savedUserSession) {
      setUser(JSON.parse(savedUserSession));
    }
    setLoading(false);
  }, []);

  //login
  function login(email, password) {
    const getUsers = JSON.parse(localStorage.getItem("users")) || [];

    const userFound = getUsers.find((u) => {
      return u.email === email && u.password === password;
    });

    if (userFound) {
      localStorage.setItem("user", JSON.stringify(userFound));
      setUser(userFound);
      return true;
    } else {
      alert("invalid cread");
      return false;
    }
  }

  //signup

  function signup(userData) {
    let usersData = JSON.parse(localStorage.getItem("users")) || [];

    const userFound = usersData.find((arraydata) => {
      return arraydata.email === userData.email;
    });

    if (userFound) {
      alert("user already exits");

      return false;
    } else {
      usersData.push(userData);
      localStorage.setItem("users", JSON.stringify(usersData));

      return true;
    }
  }

  //logout

  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <SessionContext.Provider value={{ user, login, signup, loading, logout }}>
      {children}
    </SessionContext.Provider>
  );
}
