import { BRIDGES, COMPANIES, INCIDENTS } from "@/app/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  ChevronLeft, 
  Waves, 
  Clock, 
  IndianRupee, 
  AlertTriangle, 
  CheckCircle2,
  AlertCircle,
  Map as MapIcon,
  MapPin,
  TrendingUp,
  History,
  ExternalLink
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";

export default function BridgeDetailPage({ params }: { params: { id: string } }) {
  const bridge = BRIDGES.find(b => b.id === params.id);
  if (!bridge) notFound();

  const company = COMPANIES.find(c => c.id === bridge.company_id);
  const bridgeIncidents = INCIDENTS.filter(i => i.bridge_id === bridge.id);

  const delayMonths = bridge.actual_duration_months - bridge.planned_duration_months;
  const costOverrunPercent = ((bridge.actual_cost_crore - bridge.estimated_cost_crore) / bridge.estimated_cost_crore) * 100;

  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(bridge.name + ' ' + bridge.state + ' India')}`;

  // Determine map mode: 'm' for roadmap (with traffic if possible), 'p' for terrain
  const mapMode = bridge.type === 'road' ? 'm' : 'p';
  // Attempt to add traffic layer for roads
  const trafficParam = bridge.type === 'road' ? '&layer=t' : '';
  const zoomLevel = bridge.type === 'road' ? 12 : 14;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 max-w-7xl mx-auto">
      <Link href="/bridges" className="flex items-center gap-2 text-primary hover:underline text-xs font-black uppercase tracking-widest">
        <ChevronLeft className="h-4 w-4" />
        Back to Directory
      </Link>

      <div className="flex flex-col lg:flex-row justify-between items-start gap-6 bg-white p-8 rounded-[2.5rem] shadow-sm border border-border">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black uppercase text-[11px] tracking-widest">
              {bridge.state}
            </Badge>
            <Badge variant={bridge.status === 'compromised' ? 'destructive' : 'secondary'} className="font-black uppercase text-[11px] tracking-widest">
              {bridge.status === 'compromised' ? 'Structural Alert' : `Completed ${bridge.completion_year}`}
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-black font-headline text-primary tracking-tighter leading-tight">{bridge.name}</h1>
          <div className="flex items-center gap-6 text-muted-foreground font-bold text-sm">
            <div className="flex items-center gap-1.5">
              {bridge.type === 'bridge' ? <Waves className="h-4 w-4" /> : <MapIcon className="h-4 w-4" />}
              <span>{bridge.river ? `River: ${bridge.river}` : 'Strategic Infrastructure'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span>{bridge.start_year} — {bridge.completion_year}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 p-6 bg-muted/30 rounded-3xl min-w-[280px]">
          <div className="h-16 w-16 rounded-2xl bg-white flex items-center justify-center shadow-lg">
            <Building2 className="h-8 w-8 text-primary" />
          </div>
          <div>
            <div className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em]">Builder</div>
            <Link href={`/companies/${company?.id}`} className="text-xl font-black text-primary hover:underline block">
              {company?.name}
            </Link>
          </div>
        </div>
      </div>

      {/* Project Efficiency & Financials */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-none shadow-xl bg-white p-6 rounded-[2rem] space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Total Investment</div>
            <IndianRupee className="h-4 w-4 text-primary opacity-30" />
          </div>
          <div className="text-3xl font-black text-primary">₹{bridge.actual_cost_crore} Cr</div>
          <div className="text-[11px] font-bold text-muted-foreground bg-muted/50 px-2.5 py-1 rounded-md inline-block">
            Estimated: ₹{bridge.estimated_cost_crore} Cr
          </div>
        </Card>

        <Card className="border-none shadow-xl bg-white p-6 rounded-[2rem] space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Cost Variance</div>
            <TrendingUp className={cn("h-4 w-4 opacity-30", costOverrunPercent > 0 ? "text-destructive" : "text-[#4CCD38]")} />
          </div>
          <div className={cn(
            "text-3xl font-black",
            costOverrunPercent > 0 ? "text-destructive" : "text-[#4CCD38]"
          )}>
            {costOverrunPercent > 0 ? `+${costOverrunPercent.toFixed(1)}%` : "On Budget"}
          </div>
          <div className="text-[11px] font-bold text-muted-foreground">Budget Audit Verdict</div>
        </Card>

        <Card className="border-none shadow-xl bg-white p-6 rounded-[2rem] space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Project Timeline</div>
            <History className="h-4 w-4 text-primary opacity-30" />
          </div>
          <div className="text-xl font-black text-primary tracking-tighter">
            {bridge.start_year} — {bridge.completion_year}
          </div>
          <div className="text-[11px] font-bold text-muted-foreground bg-muted/50 px-2.5 py-1 rounded-md inline-block">
            Construction: {bridge.actual_duration_months} Months
          </div>
        </Card>

        <Card className="border-none shadow-xl bg-white p-6 rounded-[2rem] space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Efficiency Delay</div>
            <AlertCircle className={cn("h-4 w-4 opacity-30", delayMonths > 0 ? "text-primary" : "text-[#4CCD38]")} />
          </div>
          <div className={cn(
            "text-3xl font-black",
            delayMonths > 0 ? "text-primary" : "text-[#4CCD38]"
          )}>
            {delayMonths > 0 ? `+${delayMonths} Mo` : "No Delay"}
          </div>
          <div className="text-[11px] font-bold text-muted-foreground">Cadence Assessment</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
          <CardHeader className="flex flex-row items-center justify-between p-8 pb-4">
            <CardTitle className="text-xl font-black flex items-center gap-3">
              <MapIcon className="h-6 w-6 text-primary" />
              {bridge.type === 'road' ? 'Traffic Flow & Network' : 'Geological Terrain Audit'}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-4 space-y-6">
            <div className="aspect-video relative rounded-[2rem] overflow-hidden border border-border shadow-inner bg-muted">
              <iframe
                src={`https://www.google.com/maps?q=${bridge.lat},${bridge.lng}&z=${zoomLevel}&t=${mapMode}${trafficParam}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                className={cn(
                  "brightness-95 contrast-105",
                  bridge.status === 'compromised' ? "grayscale-[30%] sepia-[10%]" : ""
                )}
              />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-muted/30 rounded-2xl space-y-1 text-center md:text-left">
                <div className="text-[11px] text-muted-foreground font-black uppercase tracking-widest">Latitude</div>
                <div className="text-xs font-mono font-bold">{bridge.lat.toFixed(5)}</div>
              </div>
              <div className="p-4 bg-muted/30 rounded-2xl space-y-1 text-center md:text-left">
                <div className="text-[11px] text-muted-foreground font-black uppercase tracking-widest">Longitude</div>
                <div className="text-xs font-mono font-bold">{bridge.lng.toFixed(5)}</div>
              </div>
              <div className="p-4 bg-muted/30 rounded-2xl space-y-1 text-center md:text-left">
                <div className="text-[11px] text-muted-foreground font-black uppercase tracking-widest">Visual Health</div>
                <div className={cn(
                  "text-xs font-bold",
                  bridge.status === 'compromised' ? "text-destructive" : "text-[#4CCD38]"
                )}>
                  {bridge.status === 'compromised' ? "Compromised" : "Operational"}
                </div>
              </div>
              <div className="p-4 bg-muted/30 rounded-2xl space-y-1 text-center md:text-left">
                <div className="text-[11px] text-muted-foreground font-black uppercase tracking-widest">Map View</div>
                <div className="text-xs font-bold uppercase tracking-tight">
                  {bridge.type === 'road' ? 'Traffic' : 'Terrain'} Mode
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-primary text-primary-foreground group hover:scale-[1.02] transition-transform duration-300">
            <CardContent className="p-8 space-y-6">
              <div className="h-16 w-16 rounded-2xl bg-white/10 flex items-center justify-center mb-2">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black leading-tight">Explore Ground Reality on Google Maps</h3>
                <p className="text-sm text-primary-foreground/70 font-medium leading-relaxed">
                  Verify current traffic, latest user photos, and community reviews for {bridge.name} in real-time.
                </p>
              </div>
              <a 
                href={googleMapsSearchUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                <Button className="w-full h-14 bg-white text-primary hover:bg-white/90 rounded-2xl font-black uppercase tracking-widest gap-2 text-xs">
                  Launch Google Maps <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-xl font-black flex items-center gap-3">
                <AlertCircle className="h-6 w-6 text-destructive" />
                Accountability Log
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-4 space-y-6">
              {bridgeIncidents.length > 0 ? (
                <div className="space-y-4">
                  {bridgeIncidents.map(incident => (
                    <div key={incident.id} className="p-5 bg-destructive/5 border border-destructive/10 rounded-3xl space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <Badge variant="destructive" className="capitalize font-black text-[10px] px-2 py-0.5">{incident.type}</Badge>
                          <div className="text-[11px] text-muted-foreground font-black">{new Date(incident.date).toLocaleDateString()}</div>
                        </div>
                        <p className="text-[13px] font-bold leading-relaxed">{incident.description}</p>
                      </div>
                      <div className="pt-2 border-t border-destructive/10">
                        <a 
                          href={incident.source_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[12px] font-black text-primary hover:text-primary/80 flex items-center gap-1.5 uppercase tracking-widest group"
                        >
                          <span className="group-hover:underline underline-offset-4 decoration-2">View Official Report</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-[#4CCD38]/5 rounded-3xl border border-[#4CCD38]/10">
                  <CheckCircle2 className="h-12 w-12 text-[#4CCD38] mx-auto mb-4 opacity-40" />
                  <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Structural Compliance OK</p>
                  <p className="text-[11px] text-muted-foreground/60 mt-1">No reported incidents for this asset.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
