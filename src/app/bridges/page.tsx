"use client";

import { useState } from "react";
import { BRIDGES, COMPANIES, INCIDENTS } from "../data/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  MapPin, 
  Waves, 
  Calendar,
  ShieldCheck,
  AlertCircle,
  Route
} from "lucide-react";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function BridgesPage() {
  const [selectedState, setSelectedState] = useState<string>("all");

  const states = Array.from(new Set(BRIDGES.map(b => b.state))).sort();

  const filteredBridges = selectedState === "all" 
    ? BRIDGES 
    : BRIDGES.filter(b => b.state === selectedState);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold font-headline text-primary">Infrastructure Directory</h1>
          <p className="text-muted-foreground">Verified bridge and road projects across Indian states.</p>
        </div>
        
        <div className="w-full md:w-64">
          <Select value={selectedState} onValueChange={setSelectedState}>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Filter by State" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All States</SelectItem>
              {states.map(state => (
                <SelectItem key={state} value={state}>{state}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBridges.map(bridge => {
          const company = COMPANIES.find(c => c.id === bridge.company_id);
          const hasIncident = INCIDENTS.some(i => i.bridge_id === bridge.id);

          return (
            <Link key={bridge.id} href={`/bridges/${bridge.id}`}>
              <Card className="h-full border-none shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 group">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="bg-primary/5 text-primary border-none">
                      {bridge.state}
                    </Badge>
                    {hasIncident ? (
                      <Badge variant="destructive" className="bg-destructive/10 text-destructive border-none flex gap-1 items-center">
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
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                    {bridge.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      {bridge.type === 'bridge' ? <Waves className="h-4 w-4 shrink-0" /> : <Route className="h-4 w-4 shrink-0" />}
                      <span>{bridge.type === 'bridge' ? `Over ${bridge.river}` : 'Expressway / Highway'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building2 className="h-4 w-4 shrink-0" />
                      <span>{company?.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4 shrink-0" />
                      <span>Completed {bridge.completion_year}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex justify-between items-end">
                    <div className="space-y-1">
                      <div className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Project Cost</div>
                      <div className="text-lg font-bold">₹{bridge.actual_cost_crore} Cr</div>
                    </div>
                    <div className="text-primary font-semibold text-xs flex items-center gap-1 group-hover:underline">
                      View Audit
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {filteredBridges.length === 0 && (
        <div className="text-center py-20 bg-muted/20 rounded-xl border-2 border-dashed border-border">
          <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
          <p className="text-xl text-muted-foreground font-medium">No projects found for this state.</p>
        </div>
      )}
    </div>
  );
}
