import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import MobileNav from "./mobileNav";
import { links, authlinks } from "./navlist";
import { useTheme } from "@/context/ThemeProvider";
import { Sun, Moon } from "lucide-react";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className='flex justify-between items-center py-4 px-8 shadow-gray-800 shadow-md dark:bg-[#206E30] bg-white'>
      <img src='/logo.png' alt='Logo' width={200} height={80} />
      <nav className='lg:flex hidden gap-16 text-lg'>
        {links.map((n) => (
          <NavLink
            key={n.title}
            to={n.path}
            className={({ isActive }) =>
              `${isActive ? "text-[#3e6947] dark:text-gray-800 font-medium" : "text-gray-600 dark:text-white"}`
            }>
            {n.title}
          </NavLink>
        ))}
      </nav>
      <button
        onClick={toggleTheme}
        className='px-3 py-1.5 rounded dark:bg-white/70 bg-[#206E30]'>
        {theme === "dark" ? (
          <Sun className='text-[#206E30] w-5 h-5' />
        ) : (
          <Moon className='text-white w-5 h-5' />
        )}
      </button>
      <nav className='lg:flex hidden gap-10'>
        {authlinks.map((n) => (
          <NavLink
            key={n.title}
            to={n.path}
            className={`border-[#0d591c] border px-3 py-1 rounded-md ${n.path === "/signup" ? "text-white bg-[#206E30]" : "bg-white text-[#206E30]"}`}>
            {n.title}
          </NavLink>
        ))}
      </nav>
      <div className='lg:hidden'>
        <MobileNav />
      </div>
    </header>
  );
}
