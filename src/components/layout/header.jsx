import React from "react";
import { NavLink } from "react-router-dom";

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
      <nav className='flex gap-16 text-lg text-gray-600'>
        {links.map((n) => (
          <NavLink key={n.title} to={n.path}>
            {n.title}
          </NavLink>
        ))}
      </nav>
      <nav className='flex gap-10'>
        {authlinks.map((n) => (
          <NavLink
            key={n.title}
            to={n.path}
            className={"border-[#206E30] border px-3 py-1 rounded-md"}>
            {n.title}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
