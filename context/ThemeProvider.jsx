import { React, useState, useEffect, useContext, createContext } from "react";

// Three steps in using context in react.
// 1) create context
export const ThemeContext = createContext();
export default function ThemeProvider({ children }) {
  const currentTheme = localStorage.getItem("theme");

  const [theme, setTheme] = useState(currentTheme || "light");
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };
  //   local storage is a storage provided by the browser, it is persistent and data stored in it is unaffected by page rendering and refresh. its methods includes getItem, setItem and removeItem. getItem is used to retrieve data, setItem sends in data and removeItem deletes data.

  // 2. pass the values to the child components using the Provider property from the context variable which in this case is ThemeContext

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3 accessing the values passed through useContext
export function useTheme() {
  return useContext(ThemeContext);
}
