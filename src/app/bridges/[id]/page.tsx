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
  Maximize2,
  Camera,
  MapPin,
  TrendingUp,
  History
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function BridgeDetailPage({ params }: { params: { id: string } }) {
  const bridge = BRIDGES.find(b => b.id === params.id);
  if (!bridge) notFound();

  const company = COMPANIES.find(c => c.id === bridge.company_id);
  const bridgeIncidents = INCIDENTS.filter(i => i.bridge_id === bridge.id);

  const delayMonths = bridge.actual_duration_months - bridge.planned_duration_months;
  const costOverrunPercent = ((bridge.actual_cost_crore - bridge.estimated_cost_crore) / bridge.estimated_cost_crore) * 100;

  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(bridge.name + ' ' + bridge.state + ' India')}`;

  // Find a suitable placeholder image from the registry
  const isCompromised = bridge.status === 'compromised';
  const placeholder = (PlaceHolderImages || []).find(img => {
    if (isCompromised && img.imageHint === 'bridge collapse') return true;
    return bridge.name.toLowerCase().includes(img.description.toLowerCase()) || 
           img.description.toLowerCase().includes(bridge.name.toLowerCase()) ||
           img.imageHint === bridge.real_image_hint;
  }) || (PlaceHolderImages && PlaceHolderImages[0]) || { 
    imageUrl: 'https://picsum.photos/seed/default-bridge/600/400', 
    imageHint: 'bridge construction' 
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 max-w-7xl mx-auto">
      <Link href="/bridges" className="flex items-center gap-2 text-primary hover:underline text-sm font-black uppercase tracking-widest">
        <ChevronLeft className="h-4 w-4" />
        Back to Directory
      </Link>

      <div className="flex flex-col lg:flex-row justify-between items-start gap-6 bg-white p-8 rounded-[2.5rem] shadow-sm border border-border">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-black uppercase text-[10px] tracking-widest">
              {bridge.state}
            </Badge>
            <Badge variant={bridge.status === 'compromised' ? 'destructive' : 'secondary'} className="font-black uppercase text-[10px] tracking-widest">
              {bridge.status === 'compromised' ? 'Structural Alert' : `Completed ${bridge.completion_year}`}
            </Badge>
          </div>
          <h1 className="text-5xl font-black font-headline text-primary tracking-tighter leading-tight">{bridge.name}</h1>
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
            <div className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Builder</div>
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
            <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Total Investment</div>
            <IndianRupee className="h-4 w-4 text-primary opacity-30" />
          </div>
          <div className="text-3xl font-black text-primary">₹{bridge.actual_cost_crore} Cr</div>
          <div className="text-[10px] font-bold text-muted-foreground bg-muted/50 px-2 py-1 rounded-md inline-block">
            Estimated: ₹{bridge.estimated_cost_crore} Cr
          </div>
        </Card>

        <Card className="border-none shadow-xl bg-white p-6 rounded-[2rem] space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Cost Variance</div>
            <TrendingUp className={cn("h-4 w-4 opacity-30", costOverrunPercent > 0 ? "text-destructive" : "text-[#4CCD38]")} />
          </div>
          <div className={cn(
            "text-3xl font-black",
            costOverrunPercent > 0 ? "text-destructive" : "text-[#4CCD38]"
          )}>
            {costOverrunPercent > 0 ? `+${costOverrunPercent.toFixed(1)}%` : "On Budget"}
          </div>
          <div className="text-[10px] font-bold text-muted-foreground">Budget Audit Verdict</div>
        </Card>

        <Card className="border-none shadow-xl bg-white p-6 rounded-[2rem] space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Project Timeline</div>
            <History className="h-4 w-4 text-primary opacity-30" />
          </div>
          <div className="text-4xl md:text-5xl font-black text-primary tracking-tighter">
            {bridge.start_year} — {bridge.completion_year}
          </div>
          <div className="text-[10px] font-bold text-muted-foreground bg-muted/50 px-2 py-1 rounded-md inline-block">
            Construction: {bridge.actual_duration_months} Months
          </div>
        </Card>

        <Card className="border-none shadow-xl bg-white p-6 rounded-[2rem] space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Efficiency Delay</div>
            <AlertCircle className={cn("h-4 w-4 opacity-30", delayMonths > 0 ? "text-primary" : "text-[#4CCD38]")} />
          </div>
          <div className={cn(
            "text-3xl font-black",
            delayMonths > 0 ? "text-primary" : "text-[#4CCD38]"
          )}>
            {delayMonths > 0 ? `+${delayMonths} Mo` : "No Delay"}
          </div>
          <div className="text-[10px] font-bold text-muted-foreground">Cadence Assessment</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
          <CardHeader className="flex flex-row items-center justify-between p-8 pb-4">
            <CardTitle className="text-xl font-black flex items-center gap-3">
              <MapIcon className="h-6 w-6 text-primary" />
              Satellite Visual Verification
            </CardTitle>
            <div className="flex gap-2">
              <a href={googleMapsSearchUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="text-[10px] font-black uppercase border-primary/20">
                  <MapPin className="h-3 w-3 mr-1" /> View in Google Maps
                </Button>
              </a>
              <Link href="/map" className="text-xs text-primary font-black hover:underline flex items-center gap-1 uppercase tracking-widest bg-primary/5 px-3 py-1.5 rounded-lg">
                Full Audit <Maximize2 className="h-4 w-4" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-4 space-y-6">
            <div className="aspect-video relative rounded-[2rem] overflow-hidden border border-border shadow-inner bg-muted">
              <iframe
                src={`https://www.google.com/maps?q=${bridge.lat},${bridge.lng}&z=16&t=k&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                className={cn(
                  "brightness-90 contrast-110",
                  bridge.status === 'compromised' ? "grayscale-[50%] sepia-[20%]" : "grayscale-[30%]"
                )}
              />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-muted/30 rounded-2xl space-y-1">
                <div className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Latitude</div>
                <div className="text-sm font-mono font-bold">{bridge.lat.toFixed(5)}</div>
              </div>
              <div className="p-4 bg-muted/30 rounded-2xl space-y-1">
                <div className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Longitude</div>
                <div className="text-sm font-mono font-bold">{bridge.lng.toFixed(5)}</div>
              </div>
              <div className="p-4 bg-muted/30 rounded-2xl space-y-1">
                <div className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Visual Health</div>
                <div className={cn(
                  "text-sm font-bold",
                  bridge.status === 'compromised' ? "text-destructive" : "text-[#4CCD38]"
                )}>
                  {bridge.status === 'compromised' ? "Compromised" : "Operational"}
                </div>
              </div>
              <div className="p-4 bg-muted/30 rounded-2xl space-y-1">
                <div className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Precision</div>
                <div className="text-sm font-bold">100% Audit</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
          <CardHeader className="p-8 pb-4">
            <CardTitle className="text-xl font-black flex items-center gap-3">
              <Camera className="h-6 w-6 text-destructive" />
              Field Evidence
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-4 space-y-6">
            <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden group">
              <Image 
                src={placeholder.imageUrl} 
                fill 
                alt="Infrastructure Field View" 
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                data-ai-hint={placeholder.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-[10px] font-black uppercase tracking-widest opacity-80">
                Ground Reality Audit
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
               <h4 className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">Accountability Log</h4>
               {bridgeIncidents.length > 0 ? (
                <div className="space-y-4">
                  {bridgeIncidents.map(incident => (
                    <div key={incident.id} className="p-5 bg-destructive/5 border border-destructive/10 rounded-3xl space-y-3">
                      <div className="flex justify-between items-start">
                        <Badge variant="destructive" className="capitalize font-black text-[9px] px-2 py-0.5">{incident.type}</Badge>
                        <div className="text-[10px] text-muted-foreground font-black">{new Date(incident.date).toLocaleDateString()}</div>
                      </div>
                      <p className="text-xs font-bold leading-relaxed">{incident.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 bg-[#4CCD38]/5 rounded-3xl border border-[#4CCD38]/10">
                  <CheckCircle2 className="h-12 w-12 text-[#4CCD38] mx-auto mb-4 opacity-40" />
                  <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Structural Compliance OK</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
