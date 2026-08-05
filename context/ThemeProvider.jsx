import { React, useState, useEffect, useContext, createContext } from "react";

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };
  //   local storage is a storage provided by the browser, it is persistent and data stored in it is unaffected by page rendering and refresh. its methods includes getItem, setItem and removeItem. getItem is used to retrieve data, setItem sends in data and removeItem deletes data.
  // Three steps in using context in react.
  // 1) create context
  const ThemeContext = createContext();
  // 2. pass the values to the child components using the Provider property from the context variable which in this case is ThemeContext
  return (
    <ThemeContext.Provider value={{ theme }}>{children}</ThemeContext.Provider>
  );
}
