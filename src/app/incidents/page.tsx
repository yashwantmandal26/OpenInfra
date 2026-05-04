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
  Filter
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
      incident.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold font-headline text-primary">Incident Watch</h1>
          <p className="text-muted-foreground">Transparent monitoring of structural failures and closures.</p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by bridge or company..." 
            className="pl-10 bg-white"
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
            <Card key={incident.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row">
                <div className={cn(
                  "md:w-16 p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-border",
                  incident.severity === "high" ? "bg-destructive/10" : 
                  incident.severity === "medium" ? "bg-orange-100" : "bg-yellow-50"
                )}>
                  <AlertTriangle className={cn(
                    "h-8 w-8",
                    incident.severity === "high" ? "text-destructive" : 
                    incident.severity === "medium" ? "text-orange-600" : "text-yellow-600"
                  )} />
                </div>
                
                <div className="flex-1 p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                      <Link href={`/bridges/${bridge?.id}`} className="text-xl font-bold text-primary hover:underline">
                        {bridge?.name}
                      </Link>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {bridge?.state}
                        </div>
                        <div className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          <Link href={`/companies/${company?.id}`} className="hover:text-primary hover:underline">
                            {company?.name}
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-xs font-bold text-muted-foreground uppercase">Incident Date</div>
                        <div className="text-sm font-medium">{new Date(incident.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                      </div>
                      <Badge className={cn(
                        "capitalize",
                        incident.type === "collapse" ? "bg-destructive text-destructive-foreground" :
                        incident.type === "damage" ? "bg-orange-500 text-white" : "bg-yellow-500 text-white"
                      )}>
                        {incident.type}
                      </Badge>
                    </div>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-lg">
                    <p className="text-sm leading-relaxed">{incident.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <a 
                      href={incident.source_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-primary flex items-center gap-1 hover:underline"
                    >
                      <ExternalLink className="h-3 w-3" /> View Source Report
                    </a>
                    <Link href={`/bridges/${bridge?.id}`} className="text-xs font-bold text-muted-foreground flex items-center gap-1 hover:text-primary transition-colors">
                      Bridge Details <ChevronRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}

        {filteredIncidents.length === 0 && (
          <div className="text-center py-20 bg-muted/20 rounded-xl border-2 border-dashed border-border">
            <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <p className="text-xl text-muted-foreground font-medium">No incidents match your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
