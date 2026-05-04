
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  MapPin, 
  Building2, 
  AlertTriangle, 
  Trophy, 
  Search,
  LayoutDashboard
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/bridges", label: "State-wise Bridges", icon: MapPin },
  { href: "/companies", label: "Company Rankings", icon: Trophy },
  { href: "/incidents", label: "Incident Watch", icon: AlertTriangle },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-sidebar-background border-r border-sidebar-border w-64 fixed left-0 top-0">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-lg">
            <LayoutDashboard className="text-primary-foreground h-6 w-6" />
          </div>
          <span className="text-xl font-bold font-headline tracking-tight text-primary">
            BridgeLens <span className="text-secondary">India</span>
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 text-sm font-medium",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="p-4 bg-muted rounded-xl space-y-3">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Quick Search
          </div>
          <Link 
            href="/search"
            className="flex items-center gap-2 w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-muted-foreground hover:border-primary transition-colors"
          >
            <Search className="h-4 w-4" />
            Search bridges...
          </Link>
        </div>
      </div>
    </div>
  );
}
