"use client";

import { useState } from "react";
import { BRIDGES, INCIDENTS, COMPANIES } from "../data/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Info, Layers, Maximize2, AlertTriangle, ShieldCheck, MoveHorizontal, Building2, Camera } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function MapPage() {
  const [selectedProject, setSelectedProject] = useState(BRIDGES[0]);
  const projectIncidents = INCIDENTS.filter(i => i.bridge_id === selectedProject.id);
  const company = COMPANIES.find(c => c.id === selectedProject.company_id);

  // Simulate a satellite view using Google Maps embed
  const mapUrl = `https://www.google.com/maps?q=${selectedProject.lat},${selectedProject.lng}&z=15&t=k&output=embed`;

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h1 className="text-3xl font-black font-headline text-primary">Live Satellite Audit</h1>
          <p className="text-muted-foreground text-sm">Visual verification of structural integrity and construction spans.</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-white border-border gap-1 shadow-sm px-3 py-1">
            <Layers className="h-3 w-3 text-primary" />
            <span className="font-bold">Satellite Active</span>
          </Badge>
          <button className="bg-primary text-white p-2 rounded-lg shadow-lg hover:opacity-90 transition-opacity">
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 overflow-hidden">
        {/* Sidebar Project List */}
        <div className="lg:col-span-1 flex flex-col gap-3 overflow-y-auto pr-2 scrollbar-hide">
          <div className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 py-2 border-b mb-2">
            <h3 className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">Project Registry</h3>
          </div>
          {BRIDGES.map(project => {
            const hasIncident = INCIDENTS.some(i => i.bridge_id === project.id);
            const isSelected = selectedProject.id === project.id;
            
            return (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={cn(
                  "p-4 rounded-2xl border transition-all text-left group relative overflow-hidden",
                  isSelected 
                    ? "bg-primary border-primary text-primary-foreground shadow-xl shadow-primary/20 scale-[1.02]" 
                    : "bg-white border-border hover:border-primary/50 text-foreground"
                )}
              >
                <div className="flex justify-between items-start mb-2 relative z-10">
                  <Badge className={cn(
                    "text-[9px] px-1.5 py-0 border-none font-black uppercase",
                    isSelected ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                  )}>
                    {project.state}
                  </Badge>
                  {hasIncident ? (
                    <AlertTriangle className={cn("h-4 w-4", isSelected ? "text-white" : "text-destructive")} />
                  ) : (
                    <ShieldCheck className={cn("h-4 w-4", isSelected ? "text-white" : "text-[#4CCD38]")} />
                  )}
                </div>
                <div className="font-black text-sm leading-tight mb-1 relative z-10 group-hover:underline">{project.name}</div>
                <div className={cn("text-[10px] opacity-70 flex items-center gap-1 font-bold relative z-10")}>
                  <MapPin className="h-3 w-3" />
                  {project.lat.toFixed(4)}, {project.lng.toFixed(4)}
                </div>
                {isSelected && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12" />
                )}
              </button>
            );
          })}
        </div>

        {/* Map View */}
        <div className="lg:col-span-2 relative bg-white rounded-3xl border border-border overflow-hidden shadow-2xl">
          <iframe
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale-[10%] hover:grayscale-0 transition-all duration-700 brightness-95 contrast-110"
          />
          
          {/* Map Overlay info */}
          <div className="absolute top-6 left-6 p-4 bg-black/80 backdrop-blur-xl rounded-2xl text-white border border-white/10 shadow-2xl space-y-3 max-w-[280px]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#4CCD38] animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Telemetry Active</span>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-black">{selectedProject.name}</div>
              <div className="text-[10px] opacity-70">{selectedProject.state} Registry</div>
            </div>
            {selectedProject.type === 'road' && selectedProject.lat_end && (
              <div className="pt-2 border-t border-white/10">
                <div className="text-[9px] font-black uppercase opacity-50 mb-1">Construction Span</div>
                <div className="flex items-center gap-2 text-[10px] font-mono">
                  <span>S: {selectedProject.lat.toFixed(2)}</span>
                  <MoveHorizontal className="h-3 w-3" />
                  <span>E: {selectedProject.lat_end.toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4">
            <div className="p-3 bg-white/90 backdrop-blur shadow-2xl rounded-2xl border border-border flex items-center gap-4">
               <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-[10px] font-bold">Project Start</span>
               </div>
               {selectedProject.type === 'road' && (
                 <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-secondary" />
                    <span className="text-[10px] font-bold">Project End</span>
                 </div>
               )}
            </div>
          </div>
        </div>

        {/* Audit Pane */}
        <div className="lg:col-span-1 space-y-4 overflow-y-auto scrollbar-hide">
          <Card className="border-none shadow-xl overflow-hidden rounded-3xl bg-white">
            <div className="h-44 relative group">
              <Image 
                src={`https://picsum.photos/seed/${selectedProject.id}-real/600/400`}
                fill
                alt={selectedProject.name}
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                data-ai-hint={selectedProject.real_image_hint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute top-4 left-4">
                <Badge className="bg-black/50 backdrop-blur-md text-white border-white/20 gap-1 text-[9px]">
                  <Camera className="h-3 w-3" /> User Verification Photo
                </Badge>
              </div>
              <div className="absolute bottom-4 left-4 text-white">
                <div className="text-[10px] font-black uppercase tracking-widest opacity-70">Field Audit</div>
                <div className="font-black text-lg">{selectedProject.name}</div>
              </div>
            </div>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-muted/30 rounded-2xl space-y-1">
                  <div className="text-[9px] text-muted-foreground font-black uppercase tracking-wider">Contractor</div>
                  <Link href={`/companies/${selectedProject.company_id}`} className="text-xs font-black text-primary hover:underline truncate block">
                    {company?.name}
                  </Link>
                </div>
                <div className="p-3 bg-muted/30 rounded-2xl space-y-1">
                  <div className="text-[9px] text-muted-foreground font-black uppercase tracking-wider">Asset Health</div>
                  <div className="text-xs font-black text-[#4CCD38] flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3" /> Stable
                  </div>
                </div>
              </div>

              {selectedProject.type === 'road' && selectedProject.lat_end && (
                <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10px] font-black uppercase text-primary tracking-widest">Span Highlight</h4>
                    <Badge variant="outline" className="text-[9px] border-primary/20 text-primary">Verified Path</Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 space-y-1">
                      <div className="text-[8px] text-muted-foreground uppercase font-bold">Point A</div>
                      <div className="text-[10px] font-mono font-bold">{selectedProject.lat.toFixed(3)}, {selectedProject.lng.toFixed(3)}</div>
                    </div>
                    <MoveHorizontal className="h-4 w-4 text-primary shrink-0" />
                    <div className="flex-1 space-y-1 text-right">
                      <div className="text-[8px] text-muted-foreground uppercase font-bold">Point B</div>
                      <div className="text-[10px] font-mono font-bold">{selectedProject.lat_end.toFixed(3)}, {selectedProject.lng_end?.toFixed(3)}</div>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase text-muted-foreground flex items-center gap-2 tracking-[0.2em]">
                  <Info className="h-3 w-3 text-primary" /> 
                  Verification Logs
                </h4>
                {projectIncidents.length > 0 ? (
                  projectIncidents.map(incident => (
                    <div key={incident.id} className="p-4 bg-destructive/5 border border-destructive/10 rounded-2xl space-y-3 group/item">
                      <div className="flex justify-between items-center">
                        <Badge variant="destructive" className="text-[8px] h-4 font-black uppercase">{incident.type}</Badge>
                        <span className="text-[9px] text-muted-foreground font-bold">{incident.date}</span>
                      </div>
                      <p className="text-[11px] leading-relaxed font-medium">{incident.description}</p>
                      {incident.image_url && (
                        <div className="relative h-24 rounded-xl overflow-hidden border border-destructive/20 mt-2">
                          <Image src={incident.image_url} fill alt="Incident" className="object-cover" data-ai-hint="damage report" />
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="p-6 bg-[#4CCD38]/5 border border-[#4CCD38]/10 rounded-3xl text-center space-y-2">
                    <ShieldCheck className="h-8 w-8 text-[#4CCD38] mx-auto opacity-40" />
                    <p className="text-[11px] text-[#2a7a21] font-black uppercase tracking-widest">Visual Compliance Passed</p>
                    <p className="text-[10px] text-[#2a7a21]/70">No structural anomalies detected in recent satellite passes.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
