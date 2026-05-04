
"use client";

import { useState } from "react";
import { BRIDGES, COMPANIES, INCIDENTS } from "../data/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Building2, 
  MapPin, 
  Waves, 
  Calendar,
  ShieldCheck,
  AlertCircle,
  Route,
  Search,
  LayoutGrid,
  Filter
} from "lucide-react";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

export default function BridgesPage() {
  const [selectedState, setSelectedState] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const states = Array.from(new Set(BRIDGES.map(b => b.state))).sort();

  const filteredBridges = BRIDGES.filter(b => {
    const stateMatch = selectedState === "all" || b.state === selectedState;
    const typeMatch = selectedType === "all" || b.type === selectedType;
    const searchMatch = b.name.toLowerCase().includes(searchTerm.toLowerCase());
    return stateMatch && typeMatch && searchMatch;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col gap-6 px-1">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-black font-headline text-primary dark:text-foreground tracking-tight">Infrastructure Directory</h1>
          <p className="text-muted-foreground text-base md:text-lg">Detailed performance records for over 30 verified Indian projects.</p>
        </div>
        
        <div className="flex flex-col xl:flex-row items-stretch xl:items-center gap-4 bg-card p-4 rounded-[2rem] shadow-sm border border-border">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/50" />
            <Input 
              placeholder="Search project name..." 
              className="h-12 pl-12 border-none bg-muted/30 focus-visible:ring-1 focus-visible:ring-primary rounded-xl font-bold"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="h-12 w-full sm:w-[180px] border-none bg-muted/30 rounded-xl font-bold">
                <SelectValue placeholder="All States" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-border">
                <SelectItem value="all">All States</SelectItem>
                {states.map(state => (
                  <SelectItem key={state} value={state}>{state}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Tabs value={selectedType} onValueChange={setSelectedType} className="bg-muted/30 p-1 rounded-xl w-full sm:w-auto">
              <TabsList className="bg-transparent h-10 w-full sm:w-auto">
                <TabsTrigger value="all" className="flex-1 sm:flex-none text-[11px] font-black uppercase tracking-widest data-[state=active]:bg-card rounded-lg">All</TabsTrigger>
                <TabsTrigger value="bridge" className="flex-1 sm:flex-none text-[11px] font-black uppercase tracking-widest data-[state=active]:bg-card rounded-lg">Bridges</TabsTrigger>
                <TabsTrigger value="road" className="flex-1 sm:flex-none text-[11px] font-black uppercase tracking-widest data-[state=active]:bg-card rounded-lg">Roads</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredBridges.map(bridge => {
          const company = COMPANIES.find(c => c.id === bridge.company_id);
          const hasIncident = INCIDENTS.some(i => i.bridge_id === bridge.id);

          return (
            <Link key={bridge.id} href={`/bridges/${bridge.id}`}>
              <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.98] group bg-card overflow-hidden rounded-[2.5rem]">
                <div className="h-1.5 bg-primary/10 group-hover:bg-primary transition-colors" />
                <CardHeader className="pb-3 p-6 md:p-8">
                  <div className="flex justify-between items-start mb-3">
                    <Badge variant="secondary" className="bg-primary/5 text-primary dark:text-foreground border-none rounded-md px-3 py-1 text-[10px] font-black uppercase tracking-widest">
                      {bridge.state}
                    </Badge>
                    {hasIncident ? (
                      <Badge variant="destructive" className="bg-destructive/10 text-destructive border-none flex gap-1.5 items-center px-3 py-1 text-[10px] font-black uppercase tracking-widest animate-pulse">
                        <AlertCircle className="h-3.5 w-3.5" />
                        Concern
                      </Badge>
                    ) : (
                      <Badge className="bg-status-success/10 text-status-success border-none flex gap-1.5 items-center px-3 py-1 text-[10px] font-black uppercase tracking-widest">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Safe
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl md:text-2xl font-black group-hover:text-primary dark:group-hover:text-foreground transition-colors leading-tight tracking-tight">
                    {bridge.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5 p-6 md:p-8 pt-0">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-muted-foreground p-3 bg-muted/30 rounded-2xl border border-transparent group-hover:border-border transition-all">
                      {bridge.type === 'bridge' ? (
                        <div className="flex items-center gap-3 min-w-0">
                          <Waves className="h-4.5 w-4.5 shrink-0 text-primary/70 dark:text-foreground/70" />
                          <span className="text-sm font-bold truncate">{bridge.river ? `River: ${bridge.river}` : 'Bridge Structure'}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3 min-w-0">
                          <Route className="h-4.5 w-4.5 shrink-0 text-primary/70 dark:text-foreground/70" />
                          <span className="text-sm font-bold truncate">Highway Infrastructure</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-3 px-3">
                      <Building2 className="h-4.5 w-4.5 shrink-0 text-muted-foreground/40" />
                      <span className="text-sm font-bold truncate text-muted-foreground">{company?.name}</span>
                    </div>
                    <div className="flex items-center gap-3 px-3">
                      <Calendar className="h-4.5 w-4.5 shrink-0 text-muted-foreground/40" />
                      <span className="text-sm font-bold text-muted-foreground uppercase text-[11px] tracking-widest">Completed {bridge.completion_year}</span>
                    </div>
                  </div>

                  <div className="pt-5 mt-2 border-t border-border flex justify-between items-end">
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">Investment</div>
                      <div className="text-2xl font-black text-primary dark:text-foreground tracking-tighter">₹{bridge.actual_cost_crore} Cr</div>
                    </div>
                    <div className="text-primary dark:text-foreground font-black text-[11px] flex items-center gap-2 group-hover:translate-x-1 transition-all uppercase tracking-widest">
                      Audit <LayoutGrid className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {filteredBridges.length === 0 && (
        <div className="text-center py-24 bg-card rounded-[3rem] border border-dashed border-border shadow-inner mx-1">
          <div className="bg-muted/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Filter className="h-10 w-10 text-muted-foreground opacity-20" />
          </div>
          <p className="text-2xl text-muted-foreground font-black uppercase tracking-widest">No matching infrastructure</p>
          <p className="text-muted-foreground mt-2 font-bold">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
