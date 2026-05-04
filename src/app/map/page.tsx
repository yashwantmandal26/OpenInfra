"use client";

import { useState } from "react";
import { BRIDGES, INCIDENTS } from "../data/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Info, Layers, Maximize2, AlertTriangle, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function MapPage() {
  const [selectedProject, setSelectedProject] = useState(BRIDGES[0]);
  const projectIncidents = INCIDENTS.filter(i => i.bridge_id === selectedProject.id);

  // Simulate a satellite view using Google Maps embed (without API key for basic view)
  const mapUrl = `https://www.google.com/maps?q=${selectedProject.lat},${selectedProject.lng}&z=15&t=k&output=embed`;

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold font-headline text-primary">Infrastructure Satellite Watch</h1>
          <p className="text-muted-foreground text-sm">Visual audit of structural health and project site progress.</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-white border-border gap-1">
            <Layers className="h-3 w-3" />
            Satellite Layer
          </Badge>
          <Badge variant="outline" className="bg-white border-border gap-1">
            <Maximize2 className="h-3 w-3" />
            Full Screen
          </Badge>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 overflow-hidden">
        {/* Sidebar Project List */}
        <div className="lg:col-span-1 flex flex-col gap-4 overflow-y-auto pr-2">
          <h3 className="text-xs font-bold uppercase text-muted-foreground tracking-widest sticky top-0 bg-background py-2">Select Project</h3>
          {BRIDGES.map(project => {
            const hasIncident = INCIDENTS.some(i => i.bridge_id === project.id);
            const isSelected = selectedProject.id === project.id;
            
            return (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={cn(
                  "p-4 rounded-xl border transition-all text-left group",
                  isSelected 
                    ? "bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/20" 
                    : "bg-white border-border hover:border-primary/50 text-foreground"
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <Badge className={cn(
                    "text-[10px] px-1.5 py-0 border-none",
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
                <div className="font-bold text-sm leading-tight mb-1">{project.name}</div>
                <div className={cn("text-[10px] opacity-70 flex items-center gap-1")}>
                  <MapPin className="h-3 w-3" />
                  {project.lat.toFixed(4)}, {project.lng.toFixed(4)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Map View */}
        <div className="lg:col-span-2 relative bg-white rounded-2xl border border-border overflow-hidden shadow-inner">
          <iframe
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale-[20%] hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute bottom-4 left-4 p-3 bg-black/70 backdrop-blur-md rounded-lg text-white text-xs border border-white/10 flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#4CCD38] animate-pulse" />
              Live Precision
            </div>
            <div className="h-3 w-[1px] bg-white/20" />
            <div>Lat: {selectedProject.lat}</div>
            <div>Lng: {selectedProject.lng}</div>
          </div>
        </div>

        {/* Audit Pane */}
        <div className="lg:col-span-1 space-y-4 overflow-y-auto">
          <Card className="border-none shadow-sm overflow-hidden">
            <div className="h-32 relative">
              <Image 
                src={`https://picsum.photos/seed/${selectedProject.id}/400/200`}
                fill
                alt={selectedProject.name}
                className="object-cover"
                data-ai-hint={selectedProject.satellite_hint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-3 left-4 text-white">
                <div className="text-[10px] font-bold uppercase opacity-70">Close-up View</div>
                <div className="font-bold text-sm">{selectedProject.name}</div>
              </div>
            </div>
            <CardContent className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-2 bg-muted/50 rounded-lg">
                  <div className="text-[10px] text-muted-foreground font-bold uppercase">Built By</div>
                  <div className="text-xs font-semibold truncate">Contractor ID: {selectedProject.company_id}</div>
                </div>
                <div className="p-2 bg-muted/50 rounded-lg">
                  <div className="text-[10px] text-muted-foreground font-bold uppercase">Status</div>
                  <div className="text-xs font-semibold text-[#4CCD38]">Operational</div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                  <Info className="h-3 w-3" /> 
                  Incident Logs
                </h4>
                {projectIncidents.length > 0 ? (
                  projectIncidents.map(incident => (
                    <div key={incident.id} className="p-3 bg-destructive/5 border border-destructive/10 rounded-lg space-y-2">
                      <div className="flex justify-between items-center">
                        <Badge variant="destructive" className="text-[9px] h-4 uppercase">{incident.type}</Badge>
                        <span className="text-[10px] text-muted-foreground">{incident.date}</span>
                      </div>
                      <p className="text-[11px] leading-tight">{incident.description}</p>
                      {incident.image_url && (
                        <div className="relative h-20 rounded-md overflow-hidden mt-2">
                          <Image src={incident.image_url} fill alt="Incident" className="object-cover" data-ai-hint="damage report" />
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="p-4 bg-[#4CCD38]/5 border border-[#4CCD38]/10 rounded-lg text-center">
                    <p className="text-[11px] text-[#2a7a21] font-medium">No visual defects reported in verified satellite scans.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
          
          <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 space-y-2">
            <h4 className="text-xs font-bold text-primary flex items-center gap-2">
              <Layers className="h-3 w-3" />
              Visual Compliance
            </h4>
            <p className="text-[10px] leading-relaxed text-muted-foreground">
              Satellite data is refreshed every 30 days. High-resolution drone imagery is available for projects marked with "Concern".
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
