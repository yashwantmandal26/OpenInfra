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
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black font-headline text-primary tracking-tight">Infrastructure Directory</h1>
          <p className="text-muted-foreground text-lg">Detailed performance records for over 30 verified Indian projects.</p>
        </div>
        
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-border">
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search project name..." 
              className="pl-10 border-none bg-muted/50 focus-visible:ring-1 focus-visible:ring-primary"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="w-[180px] border-none bg-muted/50">
                <SelectValue placeholder="All States" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All States</SelectItem>
                {states.map(state => (
                  <SelectItem key={state} value={state}>{state}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Tabs value={selectedType} onValueChange={setSelectedType} className="bg-muted/50 p-1 rounded-lg">
              <TabsList className="bg-transparent h-8">
                <TabsTrigger value="all" className="text-xs data-[state=active]:bg-white">All</TabsTrigger>
                <TabsTrigger value="bridge" className="text-xs data-[state=active]:bg-white">Bridges</TabsTrigger>
                <TabsTrigger value="road" className="text-xs data-[state=active]:bg-white">Roads</TabsTrigger>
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
              <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group bg-white overflow-hidden">
                <div className="h-1 bg-primary/10 group-hover:bg-primary transition-colors" />
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="bg-primary/5 text-primary border-none rounded-md px-2 py-0.5">
                      {bridge.state}
                    </Badge>
                    {hasIncident ? (
                      <Badge variant="destructive" className="bg-destructive/10 text-destructive border-none flex gap-1 items-center animate-pulse">
                        <AlertCircle className="h-3 w-3" />
                        Concern
                      </Badge>
                    ) : (
                      <Badge className="bg-[#4CCD38]/10 text-[#4CCD38] border-none flex gap-1 items-center">
                        <ShieldCheck className="h-3 w-3" />
                        Safe
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors leading-tight">
                    {bridge.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3 text-muted-foreground p-2 bg-muted/30 rounded-lg">
                      {bridge.type === 'bridge' ? (
                        <div className="flex items-center gap-2">
                          <Waves className="h-4 w-4 shrink-0 text-primary/70" />
                          <span>{bridge.river ? `River: ${bridge.river}` : 'Bridge Structure'}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Route className="h-4 w-4 shrink-0 text-primary/70" />
                          <span>Highway Infrastructure</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-3 px-2">
                      <Building2 className="h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="truncate">{company?.name}</span>
                    </div>
                    <div className="flex items-center gap-3 px-2">
                      <Calendar className="h-4 w-4 shrink-0 text-muted-foreground" />
                      <span>Completed {bridge.completion_year}</span>
                    </div>
                  </div>

                  <div className="pt-4 mt-2 border-t border-border flex justify-between items-end">
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Investment</div>
                      <div className="text-xl font-black text-primary/90">₹{bridge.actual_cost_crore} Cr</div>
                    </div>
                    <div className="text-primary font-bold text-xs flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      View Audit <LayoutGrid className="h-3 w-3" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {filteredBridges.length === 0 && (
        <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-border shadow-inner">
          <div className="bg-muted/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Filter className="h-10 w-10 text-muted-foreground opacity-30" />
          </div>
          <p className="text-2xl text-muted-foreground font-bold">No matching infrastructure found.</p>
          <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
