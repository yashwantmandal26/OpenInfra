"use client";

import { useState } from "react";
import { INCIDENTS, BRIDGES, COMPANIES } from "../data/mock-data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  Search, 
  MapPin, 
  Building2, 
  ExternalLink,
  ChevronRight,
  Filter,
  ShieldAlert
} from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function IncidentsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredIncidents = INCIDENTS.filter(incident => {
    const bridge = BRIDGES.find(b => b.id === incident.bridge_id);
    const company = bridge ? COMPANIES.find(c => c.id === bridge.company_id) : null;
    
    return (
      bridge?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      incident.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bridge?.state.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-destructive font-black uppercase tracking-widest text-[10px] mb-1">
            <ShieldAlert className="h-4 w-4" /> Real-Time Accountability Watch
          </div>
          <h1 className="text-4xl font-black font-headline text-primary tracking-tighter">Incident Watch</h1>
          <p className="text-muted-foreground font-medium">Monitoring structural failures, collapses, and critical safety alerts across India.</p>
        </div>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Search bridge, state or contractor..." 
            className="h-14 pl-12 rounded-2xl bg-white shadow-lg border-none focus-visible:ring-primary/20"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredIncidents.map(incident => {
          const bridge = BRIDGES.find(b => b.id === incident.bridge_id);
          const company = COMPANIES.find(c => c.id === bridge?.company_id);

          return (
            <Card key={incident.id} className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden hover:scale-[1.01] transition-transform duration-300">
              <div className="flex flex-col lg:flex-row">
                <div className={cn(
                  "lg:w-20 p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-border",
                  incident.severity === "high" ? "bg-destructive/5" : 
                  incident.severity === "medium" ? "bg-orange-50" : "bg-yellow-50"
                )}>
                  <AlertTriangle className={cn(
                    "h-10 w-10",
                    incident.severity === "high" ? "text-destructive" : 
                    incident.severity === "medium" ? "text-orange-600" : "text-yellow-600"
                  )} />
                </div>
                
                <div className="flex-1 p-8 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-6">
                    <div className="space-y-2">
                      <Link href={`/bridges/${bridge?.id}`} className="text-2xl font-black text-primary hover:underline leading-tight block">
                        {bridge?.name}
                      </Link>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-black uppercase tracking-widest text-muted-foreground/60">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-primary" />
                          {bridge?.state}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Building2 className="h-3.5 w-3.5 text-primary" />
                          <Link href={`/companies/${company?.id}`} className="hover:text-primary transition-colors">
                            {company?.name}
                          </Link>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={cn(
                        "capitalize font-black text-[10px] tracking-widest px-4 py-1 rounded-full",
                        incident.type === "collapse" ? "bg-destructive text-white" :
                        incident.type === "damage" ? "bg-orange-500 text-white" : "bg-yellow-500 text-white"
                      )}>
                        {incident.type}
                      </Badge>
                      <div className="text-[11px] font-black text-muted-foreground/40 uppercase tracking-tighter">
                        {new Date(incident.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/30 p-6 rounded-[2rem] border border-border/50">
                    <p className="text-sm font-bold leading-relaxed text-foreground/80">{incident.description}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                    <a 
                      href={incident.source_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[11px] font-black text-primary flex items-center gap-2 hover:underline uppercase tracking-[0.2em]"
                    >
                      <ExternalLink className="h-4 w-4" /> Verification Source
                    </a>
                    <Link href={`/bridges/${bridge?.id}`} className="text-[11px] font-black text-muted-foreground flex items-center gap-2 hover:text-primary transition-all uppercase tracking-[0.2em] group">
                      Full Asset Audit <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}

        {filteredIncidents.length === 0 && (
          <div className="text-center py-32 bg-white rounded-[3rem] border border-dashed border-border shadow-inner">
            <Filter className="h-16 w-16 text-muted-foreground mx-auto mb-6 opacity-20" />
            <p className="text-2xl text-muted-foreground font-black">No matching records found.</p>
            <p className="text-muted-foreground/60 mt-2 font-bold">Try adjusting your search for state or company.</p>
          </div>
        )}
      </div>
    </div>
  );
}
