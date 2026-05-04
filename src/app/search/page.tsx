"use client";

import { useState } from "react";
import { BRIDGES, COMPANIES } from "../data/mock-data";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Search as SearchIcon, MapPin, Building2, ChevronRight, X } from "lucide-react";
import Link from "next/link";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const filteredBridges = query.length >= 2 
    ? BRIDGES.filter(b => b.name.toLowerCase().includes(query.toLowerCase()) || b.state.toLowerCase().includes(query.toLowerCase()))
    : [];

  const filteredCompanies = query.length >= 2
    ? COMPANIES.filter(c => c.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold font-headline text-primary dark:text-foreground">Global Search</h1>
        <p className="text-muted-foreground">Search by bridge name, company, or state across our entire database.</p>
      </div>

      <div className="relative">
        <div className="absolute left-6 top-1/2 -translate-y-1/2">
          <SearchIcon className="h-6 w-6 text-muted-foreground" />
        </div>
        <Input 
          autoFocus
          placeholder="Start typing bridge name or company..."
          className="h-16 pl-16 pr-16 text-xl rounded-2xl shadow-lg border-primary/20 focus-visible:ring-primary/30 bg-card"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button 
            onClick={() => setQuery("")}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-muted"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        )}
      </div>

      {query.length >= 2 ? (
        <div className="space-y-8">
          {filteredBridges.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase text-muted-foreground tracking-widest px-2">Bridges Found</h3>
              <div className="grid grid-cols-1 gap-3">
                {filteredBridges.map(bridge => (
                  <Link key={bridge.id} href={`/bridges/${bridge.id}`}>
                    <Card className="hover:bg-primary/5 dark:hover:bg-primary/10 border-none shadow-sm transition-colors bg-card">
                      <CardContent className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                            <MapPin className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="font-bold text-primary dark:text-foreground">{bridge.name}</div>
                            <div className="text-xs text-muted-foreground">{bridge.state} | {bridge.type}</div>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {filteredCompanies.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase text-muted-foreground tracking-widest px-2">Companies Found</h3>
              <div className="grid grid-cols-1 gap-3">
                {filteredCompanies.map(company => (
                  <Link key={company.id} href={`/companies/${company.id}`}>
                    <Card className="hover:bg-secondary/5 dark:hover:bg-secondary/10 border-none shadow-sm transition-colors bg-card">
                      <CardContent className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                            <Building2 className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="font-bold text-primary dark:text-foreground">{company.name}</div>
                            <div className="text-xs text-muted-foreground">{company.total_projects} Projects Completed</div>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {filteredBridges.length === 0 && filteredCompanies.length === 0 && (
            <div className="text-center py-20 bg-muted/20 rounded-2xl">
              <p className="text-muted-foreground">No results found for "{query}". Try a different term.</p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-50">
          <div className="p-6 bg-card rounded-xl border border-border text-center space-y-2">
            <div className="text-xs font-bold text-primary uppercase">Tip</div>
            <p className="text-sm">Search for "Maharashtra" to see all bridges in the state.</p>
          </div>
          <div className="p-6 bg-card rounded-xl border border-border text-center space-y-2">
            <div className="text-xs font-bold text-primary uppercase">Tip</div>
            <p className="text-sm">Search for "L&T" to see company performance metrics.</p>
          </div>
          <div className="p-6 bg-card rounded-xl border border-border text-center space-y-2">
            <div className="text-xs font-bold text-primary uppercase">Tip</div>
            <p className="text-sm">Type bridge names like "Atal Setu" for quick facts.</p>
          </div>
        </div>
      )}
    </div>
  );
}