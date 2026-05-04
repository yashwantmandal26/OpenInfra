import { BRIDGES, COMPANIES, INCIDENTS, SOURCES } from "@/app/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Building2, 
  ChevronLeft, 
  ExternalLink, 
  Waves, 
  Clock, 
  IndianRupee, 
  AlertTriangle, 
  CheckCircle2,
  AlertCircle,
  FileText,
  ShieldCheck,
  Map as MapIcon,
  Maximize2,
  MoveHorizontal,
  Camera
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function BridgeDetailPage({ params }: { params: { id: string } }) {
  const bridge = BRIDGES.find(b => b.id === params.id);
  if (!bridge) notFound();

  const company = COMPANIES.find(c => c.id === bridge.company_id);
  const bridgeIncidents = INCIDENTS.filter(i => i.bridge_id === bridge.id);
  const bridgeSources = SOURCES.filter(s => s.bridge_id === bridge.id);

  const delayMonths = bridge.actual_duration_months - bridge.planned_duration_months;
  const costOverrunPercent = ((bridge.actual_cost_crore - bridge.estimated_cost_crore) / bridge.estimated_cost_crore) * 100;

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
            {bridge.type === 'road' && (
              <Badge className="bg-secondary/10 text-secondary-foreground border-none font-black uppercase text-[10px] tracking-widest">
                Expressway Project
              </Badge>
            )}
          </div>
          <h1 className="text-5xl font-black font-headline text-primary tracking-tighter leading-tight">{bridge.name}</h1>
          <div className="flex items-center gap-6 text-muted-foreground font-bold text-sm">
            <div className="flex items-center gap-1.5">
              {bridge.type === 'bridge' ? <Waves className="h-4 w-4" /> : <MapIcon className="h-4 w-4" />}
              <span>{bridge.river ? `River: ${bridge.river}` : 'Strategic Infrastructure'}</span>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
          <CardHeader className="flex flex-row items-center justify-between p-8 pb-4">
            <CardTitle className="text-xl font-black flex items-center gap-3">
              <MapIcon className="h-6 w-6 text-primary" />
              Satellite Visual Verification
            </CardTitle>
            <Link href="/map" className="text-xs text-primary font-black hover:underline flex items-center gap-1 uppercase tracking-widest">
              Open Full Map <Maximize2 className="h-4 w-4" />
            </Link>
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

            {bridge.type === 'road' && bridge.lat_end && (
              <div className="p-6 bg-primary/5 rounded-3xl border border-primary/10 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase text-primary tracking-[0.2em]">Construction Span Profile</h4>
                  <Badge className="bg-primary/10 text-primary border-none text-[10px] font-black uppercase">Verified Builder Path</Badge>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-1 space-y-2 text-center md:text-left">
                    <div className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Commencement Point</div>
                    <div className="text-lg font-black text-primary">{bridge.lat.toFixed(4)}, {bridge.lng.toFixed(4)}</div>
                  </div>
                  <MoveHorizontal className="h-8 w-8 text-primary/30 shrink-0" />
                  <div className="flex-1 space-y-2 text-center md:text-right">
                    <div className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Completion Point</div>
                    <div className="text-lg font-black text-primary">{bridge.lat_end.toFixed(4)}, {bridge.lng_end?.toFixed(4)}</div>
                  </div>
                </div>
              </div>
            )}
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
                src={`https://picsum.photos/seed/${bridge.id}-field/600/400`} 
                fill 
                alt="Infrastructure Field View" 
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                data-ai-hint={bridge.real_image_hint}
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
                      <a 
                        href={incident.source_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[10px] text-primary font-black flex items-center gap-1 hover:underline pt-2 uppercase tracking-widest"
                      >
                        <ExternalLink className="h-3 w-3" /> View Evidence Report
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 bg-[#4CCD38]/5 rounded-3xl border border-[#4CCD38]/10">
                  <CheckCircle2 className="h-12 w-12 text-[#4CCD38] mx-auto mb-4 opacity-40" />
                  <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Structural Compliance OK</p>
                  <p className="text-[10px] text-muted-foreground mt-1 px-4">Satellite and ground telemetry confirm asset integrity.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
          <CardHeader className="bg-primary/5 p-8">
            <CardTitle className="text-xl font-black flex items-center gap-3">
              <Clock className="h-6 w-6 text-primary" />
              Timeline Discrepancy
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">DPR Duration</div>
                <div className="text-2xl font-black text-primary">{bridge.planned_duration_months} <span className="text-xs uppercase">Mo</span></div>
              </div>
              <div className="space-y-2">
                <div className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Actual Delivery</div>
                <div className="text-2xl font-black text-primary">{bridge.actual_duration_months} <span className="text-xs uppercase">Mo</span></div>
              </div>
            </div>

            <div className={cn(
              "p-6 rounded-3xl flex items-center justify-between shadow-inner",
              delayMonths <= 0 ? "bg-[#4CCD38]/10" : "bg-status-warning/10"
            )}>
              <div className="text-xs font-black uppercase tracking-widest text-muted-foreground">Audit Verdict</div>
              <div className={cn(
                "text-2xl font-black",
                delayMonths <= 0 ? "text-[#4CCD38]" : "text-[#d1a31b]"
              )}>
                {delayMonths <= 0 ? "Delivered On Time" : `+${delayMonths} Month Delay`}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
          <CardHeader className="bg-secondary/10 p-8">
            <CardTitle className="text-xl font-black flex items-center gap-3">
              <IndianRupee className="h-6 w-6 text-secondary" />
              Financial Audit
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Estimated Cost</div>
                <div className="text-2xl font-black text-primary">₹{bridge.estimated_cost_crore} <span className="text-xs uppercase">Cr</span></div>
              </div>
              <div className="space-y-2">
                <div className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Final Audit Cost</div>
                <div className="text-2xl font-black text-primary">₹{bridge.actual_cost_crore} <span className="text-xs uppercase">Cr</span></div>
              </div>
            </div>

            <div className={cn(
              "p-6 rounded-3xl flex items-center justify-between shadow-inner",
              costOverrunPercent <= 5 ? "bg-[#4CCD38]/10" : "bg-destructive/10"
            )}>
              <div className="text-xs font-black uppercase tracking-widest text-muted-foreground">Cost Variance</div>
              <div className={cn(
                "text-2xl font-black",
                costOverrunPercent <= 5 ? "text-[#4CCD38]" : "text-destructive"
              )}>
                {costOverrunPercent.toFixed(1)}% <span className="text-xs uppercase">{costOverrunPercent > 0 ? 'Overrun' : 'Under'}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden">
        <CardHeader className="p-8 pb-4">
          <CardTitle className="text-xl font-black flex items-center gap-3">
            <FileText className="h-6 w-6 text-primary" />
            Verification Data Sources
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bridgeSources.length > 0 ? bridgeSources.map(source => (
              <a 
                key={source.id}
                href={source.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 bg-muted/30 rounded-3xl hover:bg-muted/50 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "p-3 rounded-2xl bg-white shadow-sm",
                    source.source_type === "government" ? "text-primary" : "text-secondary"
                  )}>
                    {source.source_type === "government" ? <ShieldCheck className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                  </div>
                  <div>
                    <div className="text-xs font-black uppercase tracking-widest leading-none">{source.source_type} Verified</div>
                    <div className="text-[10px] text-muted-foreground font-bold truncate max-w-[140px] mt-1">{source.source_url}</div>
                  </div>
                </div>
                <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            )) : (
              <p className="text-sm text-muted-foreground text-center py-4 italic">Public records indicate sanctioned project status.</p>
            )}
          </div>
          <div className="mt-8 p-6 bg-yellow-50 rounded-[2rem] border border-yellow-100 flex gap-4">
            <AlertCircle className="h-6 w-6 text-yellow-600 shrink-0" />
            <div className="space-y-1">
              <h4 className="text-xs font-black text-yellow-800 uppercase tracking-widest">Accuracy Notice</h4>
              <p className="text-[11px] text-yellow-700 font-medium leading-relaxed">
                Coordinate data is obtained via sanctioned DPR filings. Satellite imagery of structural failures is updated following public news reports.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}