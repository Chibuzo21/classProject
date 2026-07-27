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

export default function MobileNav() {
  return (
    <div>
      <Sheet>
        <SheetTrigger asChild>
          <button>
            <Menu />
          </button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <VisuallyHidden>
              <SheetTitle>Are you absolutely sure?</SheetTitle>
              <SheetDescription>This action cannot be undone.</SheetDescription>
            </VisuallyHidden>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
