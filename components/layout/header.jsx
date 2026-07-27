import React from "react";
import { NavLink } from "react-router-dom";
import MobileNav from "./mobileNav";

const links = [
  { path: "/", title: "Home" },
  { path: "/about", title: "About us" },
  { path: "/contact", title: "Contact" },
];
const authlinks = [
  { path: "/login", title: "Login" },
  { path: "/signup", title: "Sign up" },
];
export default function Header() {
  return (
    <header className='flex justify-between items-center py-4 px-8 shadow-gray-800 shadow-md'>
      <img src='/logo.png' alt='Logo' width={200} height={80} />
      <nav className='lg:flex hidden gap-16 text-lg'>
        {links.map((n) => (
          <NavLink
            key={n.title}
            to={n.path}
            className={({ isActive }) =>
              `${isActive ? "text-[#206E30] font-medium" : "text-gray-600"}`
            }>
            {n.title}
          </NavLink>
        ))}
      </nav>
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
