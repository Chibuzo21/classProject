import React from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { links, authlinks } from "./navlist";
import { NavLink } from "react-router-dom";

export default function MobileNav() {
  return (
    <div>
      <Sheet>
        <SheetTrigger>
          <Menu />
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <VisuallyHidden>
              <SheetTitle>Are you absolutely sure?</SheetTitle>
              <SheetDescription>This action cannot be undone.</SheetDescription>
            </VisuallyHidden>
          </SheetHeader>
          <header className='px-6 h-full'>
            <nav className='flex flex-col gap-4 text-lg'>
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
            <nav className='flex flex-wrap justify-end mt-32 gap-2'>
              {authlinks.map((n) => (
                <NavLink
                  key={n.title}
                  to={n.path}
                  className={`border-[#0d591c] border px-6 py-2 rounded-md ${n.path === "/signup" ? "text-white bg-[#206E30]" : "bg-white text-[#206E30]"}`}>
                  {n.title}
                </NavLink>
              ))}
            </nav>
          </header>
        </SheetContent>
      </Sheet>
    </div>
  );
}
