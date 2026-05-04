import { BRIDGES, COMPANIES, INCIDENTS } from "@/app/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  ChevronLeft, 
  Waves, 
  Clock, 
  Map as MapIcon,
  MapPin,
  AlertCircle,
  ExternalLink,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import { FormattedDate } from "@/components/FormattedDate";

export default async function BridgeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bridge = BRIDGES.find(b => b.id === id);
  if (!bridge) notFound();

  const company = COMPANIES.find(c => c.id === bridge.company_id);
  const bridgeIncidents = INCIDENTS.filter(i => i.bridge_id === bridge.id);

  const delayMonths = bridge.actual_duration_months - bridge.planned_duration_months;
  const costOverrunPercent = ((bridge.actual_cost_crore - bridge.estimated_cost_crore) / bridge.estimated_cost_crore) * 100;

  // Context-aware Audit Verdicts
  const efficiencyVerdict = bridge.status === 'compromised' 
    ? 'Critical Safety Failure' 
    : (delayMonths > 12 ? 'Severe Delay' : (delayMonths > 0 ? 'Cadence Discrepancy' : 'Delivery Cadence OK'));

  const costVerdict = bridge.status === 'compromised'
    ? 'Structural Audit: FAILED'
    : (costOverrunPercent > 10 ? 'High Budget Overrun' : 'Fiscal Target Met');

  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(bridge.name + ' ' + bridge.state + ' India')}`;
  const mapMode = bridge.type === 'road' ? 'm' : 'p';
  const trafficParam = bridge.type === 'road' ? '&layer=t' : '';
  const zoomLevel = bridge.type === 'road' ? 12 : 14;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 max-w-7xl mx-auto pb-12">
      <Link href="/bridges" className="flex items-center gap-2 text-primary dark:text-foreground hover:underline text-xs font-black uppercase tracking-widest">
        <ChevronLeft className="h-4 w-4" />
        Back to Directory
      </Link>

      <div className="flex flex-col lg:flex-row justify-between items-start gap-6 bg-card p-6 md:p-8 rounded-[2.5rem] shadow-sm border border-border">
        <div className="space-y-4 flex-1">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-primary/5 text-primary dark:text-foreground border-primary/20 font-black uppercase text-[11px] tracking-widest px-3">
              {bridge.state}
            </Badge>
            <Badge variant={bridge.status === 'compromised' ? 'destructive' : 'secondary'} className="font-black uppercase text-[11px] tracking-widest px-3">
              {bridge.status === 'compromised' ? 'Structural Alert' : `Completed ${bridge.completion_year}`}
            </Badge>
          </div>
          <h1 className="text-3xl md:text-5xl font-black font-headline text-primary dark:text-foreground tracking-tighter leading-tight">{bridge.name}</h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground font-bold text-sm">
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

        <div className="flex items-center gap-4 p-5 bg-muted/30 rounded-3xl min-w-full lg:min-w-[320px]">
          <div className="h-14 w-14 rounded-2xl bg-card flex items-center justify-center shadow-md">
            <Building2 className="h-7 w-7 text-primary dark:text-foreground" />
          </div>
          <div>
            <div className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Builder</div>
            <Link href={`/companies/${company?.id}`} className="text-lg font-black text-primary dark:text-foreground hover:underline block">
              {company?.name}
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-none shadow-xl bg-card p-6 rounded-[2rem] space-y-3">
          <div className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Total Investment</div>
          <div className="text-2xl font-black text-primary dark:text-foreground">₹{bridge.actual_cost_crore} Cr</div>
          <div className="text-[11px] font-bold text-muted-foreground bg-muted/50 px-2.5 py-1 rounded-md inline-block">
            Estimated: ₹{bridge.estimated_cost_crore} Cr
          </div>
        </Card>

        <Card className="border-none shadow-xl bg-card p-6 rounded-[2rem] space-y-3">
          <div className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Fiscal Verdict</div>
          <div className={cn(
            "text-2xl font-black",
            (costOverrunPercent > 0 || bridge.status === 'compromised') ? "text-destructive" : "text-status-success"
          )}>
            {bridge.status === 'compromised' ? 'FAILED' : (costOverrunPercent > 0 ? `+${costOverrunPercent.toFixed(1)}%` : "On Budget")}
          </div>
          <div className="text-[11px] font-bold text-muted-foreground">Audit: {costVerdict}</div>
        </Card>

        <Card className="border-none shadow-xl bg-card p-6 rounded-[2rem] space-y-3">
          <div className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Project Timeline</div>
          <div className="text-2xl font-black text-primary dark:text-foreground tracking-tighter">
            {bridge.start_year} — {bridge.completion_year}
          </div>
          <div className="text-[11px] font-bold text-muted-foreground bg-muted/50 px-2.5 py-1 rounded-md inline-block">
            {bridge.actual_duration_months} Months Total
          </div>
        </Card>

        <Card className="border-none shadow-xl bg-card p-6 rounded-[2rem] space-y-3">
          <div className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Efficiency Status</div>
          <div className={cn(
            "text-2xl font-black",
            (delayMonths > 0 || bridge.status === 'compromised') ? "text-destructive" : "text-status-success"
          )}>
            {bridge.status === 'compromised' ? "CRITICAL" : (delayMonths > 0 ? `+${delayMonths} Months` : "No Delay")}
          </div>
          <div className="text-[11px] font-bold text-muted-foreground">{efficiencyVerdict}</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-card">
          <CardHeader className="p-6 md:p-8 pb-4">
            <CardTitle className="text-xl font-black flex items-center gap-3">
              <MapIcon className="h-6 w-6 text-primary dark:text-foreground" />
              {bridge.type === 'road' ? 'Traffic Flow & Network' : 'Geological Terrain Audit'}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 md:p-8 pt-4 space-y-6">
            <div className="aspect-video relative rounded-[2rem] overflow-hidden border border-border shadow-inner bg-muted">
              <iframe
                src={`https://www.google.com/maps?q=${bridge.lat},${bridge.lng}&z=${zoomLevel}&t=${mapMode}${trafficParam}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                className="brightness-95 contrast-105 dark:invert dark:hue-rotate-180 dark:brightness-75"
              />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-muted/30 rounded-2xl space-y-1">
                <div className="text-[11px] text-muted-foreground font-black uppercase tracking-widest">Latitude</div>
                <div className="text-xs font-mono font-bold">{bridge.lat.toFixed(5)}</div>
              </div>
              <div className="p-4 bg-muted/30 rounded-2xl space-y-1">
                <div className="text-[11px] text-muted-foreground font-black uppercase tracking-widest">Longitude</div>
                <div className="text-xs font-mono font-bold">{bridge.lng.toFixed(5)}</div>
              </div>
              <div className="p-4 bg-muted/30 rounded-2xl space-y-1">
                <div className="text-[11px] text-muted-foreground font-black uppercase tracking-widest">Visual Health</div>
                <div className={cn("text-xs font-bold", bridge.status === 'compromised' ? "text-destructive" : "text-status-success")}>
                  {bridge.status === 'compromised' ? "Compromised" : "Operational"}
                </div>
              </div>
              <div className="p-4 bg-muted/30 rounded-2xl space-y-1">
                <div className="text-[11px] text-muted-foreground font-black uppercase tracking-widest">View Mode</div>
                <div className="text-xs font-bold uppercase">{bridge.type === 'road' ? 'Traffic' : 'Terrain'}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-primary text-primary-foreground">
            <CardContent className="p-8 space-y-6">
              <div className="h-16 w-16 rounded-2xl bg-card/10 flex items-center justify-center">
                <MapPin className="h-8 w-8 text-primary-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black leading-tight">Inspect Ground Reality</h3>
                <p className="text-sm text-primary-foreground/70 font-medium">
                  Verify current traffic, latest user photos, and community reviews for {bridge.name} directly on Google Maps.
                </p>
              </div>
              <Button asChild className="w-full h-14 bg-card text-primary dark:text-foreground hover:bg-card/90 rounded-2xl font-black uppercase tracking-widest text-xs">
                <a href={googleMapsSearchUrl} target="_blank" rel="noopener noreferrer">
                  Launch Google Maps <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-[2.5rem] bg-card">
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
                      <div className="flex justify-between items-start">
                        <Badge variant="destructive" className="font-black text-[10px] px-2 py-0.5">{incident.type}</Badge>
                        <FormattedDate date={incident.date} className="text-muted-foreground/60" />
                      </div>
                      <p className="text-[13px] font-bold leading-relaxed">{incident.description}</p>
                      <div className="pt-3 border-t border-border">
                        <a 
                          href={incident.source_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[12px] font-black text-primary dark:text-foreground hover:underline underline-offset-4 decoration-2 flex items-center gap-1.5 uppercase tracking-widest"
                        >
                          View Official Report <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-status-success/5 rounded-3xl border border-status-success/10">
                  <CheckCircle2 className="h-12 w-12 text-status-success mx-auto mb-4 opacity-40" />
                  <p className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Structural Audit Passed</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}