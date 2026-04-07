"use client";

import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useState } from "react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about/" },
  { name: "Programs", href: "/programs/" },
  { name: "Staff", href: "/staff/" },
  { name: "Facilities", href: "/facilities/" },
  { name: "Contact", href: "/contact/" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold text-primary">Riley Day Care</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Contact Info & CTA */}
        <div className="hidden lg:flex items-center space-x-4">
          <a
            href="tel:+19722860357"
            className="flex items-center text-sm font-medium text-primary hover:text-primary/80"
          >
            <Phone className="mr-2 h-4 w-4" />
            (972) 286-0357
          </a>
          <Button size="sm">
            <Link href="/contact/">Schedule Tour</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger className="lg:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col space-y-6 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">Riley Day Care</span>
                <SheetClose>
                  <Button variant="ghost" size="icon">
                    <X className="h-5 w-5" />
                  </Button>
                </SheetClose>
              </div>
              <nav className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <SheetClose key={item.name}>
                    <Link
                      href={item.href}
                      className="text-lg font-medium text-foreground hover:text-primary block py-2"
                    >
                      {item.name}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="border-t pt-4">
                <a
                  href="tel:+19722860357"
                  className="flex items-center text-primary font-medium mb-4"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  (972) 286-0357
                </a>
                <Button className="w-full">
                  <Link href="/contact/">Schedule a Tour</Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
