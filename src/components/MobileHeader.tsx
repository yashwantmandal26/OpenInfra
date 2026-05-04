"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShieldCheck, Search, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger,
  SheetClose
} from "@/components/ui/sheet";
import { navItems } from "./Navigation";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export function MobileHeader() {
  const pathname = usePathname();

  return (
    <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-background border-b border-border z-[60] flex items-center justify-between px-4">
      <Link href="/" className="flex items-center gap-2">
        <div className="bg-primary p-1 rounded-lg">
          <ShieldCheck className="text-primary-foreground h-5 w-5" />
        </div>
        <span className="text-xl font-black font-headline tracking-tighter text-primary dark:text-foreground">
          OpenInfra
        </span>
      </Link>

      <div className="flex items-center gap-2">
        <Link href="/search">
          <Button variant="ghost" size="icon" className="text-primary dark:text-foreground">
            <Search className="h-5 w-5" />
          </Button>
        </Link>
        
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-primary dark:text-foreground">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] p-0 bg-background">
            <SheetHeader className="p-8 border-b border-border">
              <SheetTitle className="text-left">
                <div className="flex items-center gap-2">
                  <div className="bg-primary p-1.5 rounded-lg">
                    <ShieldCheck className="text-primary-foreground h-6 w-6" />
                  </div>
                  <span className="text-2xl font-black font-headline tracking-tighter text-primary dark:text-foreground">
                    OpenInfra
                  </span>
                </div>
              </SheetTitle>
            </SheetHeader>
            <div className="p-4 space-y-2 flex flex-col h-full">
              <div className="flex-1 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                  
                  return (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-4 py-4 rounded-2xl transition-all duration-300 text-sm font-bold",
                          isActive 
                            ? "bg-primary text-primary-foreground shadow-lg" 
                            : "text-muted-foreground hover:bg-muted hover:text-primary"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                        {item.label}
                      </Link>
                    </SheetClose>
                  );
                })}
                <SheetClose asChild>
                  <Link
                    href="/"
                    className={cn(
                      "flex items-center gap-3 px-4 py-4 rounded-2xl transition-all duration-300 text-sm font-bold",
                      pathname === "/" ? "bg-muted text-primary" : "text-muted-foreground"
                    )}
                  >
                    <Info className="h-5 w-5" />
                    Introduction
                  </Link>
                </SheetClose>
              </div>
              
              <div className="pb-24 pt-4 border-t border-border">
                <ThemeToggle />
                <p className="mt-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest text-center">
                  Infrastructure Accountability Portal
                </p>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
