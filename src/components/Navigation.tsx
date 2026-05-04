"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  MapPin, 
  AlertTriangle, 
  Trophy, 
  Search,
  Newspaper,
  ShieldCheck,
  Info
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/bridges", label: "Infra Directory", icon: MapPin },
  { href: "/companies", label: "Accountability", icon: Trophy },
  { href: "/incidents", label: "Incident Watch", icon: AlertTriangle },
  { href: "/news", label: "Infra News", icon: Newspaper },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col h-full bg-card border-r border-border w-64 fixed left-0 top-0 z-50">
      <div className="p-8">
        <Link href="/" className="flex flex-col gap-1 group">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg shadow-lg shadow-primary/20">
              <ShieldCheck className="text-primary-foreground h-6 w-6" />
            </div>
            <span className="text-2xl font-black font-headline tracking-tighter text-primary dark:text-foreground">
              OpenInfra
            </span>
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary ml-11">
            Accountability
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 text-sm font-bold group",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20 scale-[1.02]" 
                  : "text-muted-foreground hover:bg-muted hover:text-primary"
              )}
            >
              <Icon className={cn(
                "h-5 w-5 transition-transform duration-300",
                isActive ? "scale-110" : "group-hover:scale-110"
              )} />
              {item.label}
            </Link>
          );
        })}
        
        <Link
          href="/"
          className={cn(
            "flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 text-sm font-bold text-muted-foreground hover:bg-muted hover:text-primary",
            pathname === "/" && "bg-muted text-primary"
          )}
        >
          <Info className="h-5 w-5" />
          Introduction
        </Link>
      </nav>

      <div className="p-6 space-y-4">
        <ThemeToggle />
        <div className="p-5 bg-muted/40 rounded-[2rem] space-y-4 border border-border/50 shadow-inner">
          <div className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] px-1">
            Quick Audit
          </div>
          <Link 
            href="/search"
            className="flex items-center gap-3 w-full px-4 py-3 bg-card border border-border rounded-xl text-xs font-bold text-muted-foreground hover:border-primary hover:shadow-lg transition-all"
          >
            <Search className="h-4 w-4 text-primary" />
            Search Database
          </Link>
          <div className="text-[9px] leading-relaxed text-muted-foreground/60 px-1 italic">
            Visual verification active. Records updated monthly.
          </div>
        </div>
      </div>
    </aside>
  );
}
