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
  Maximize2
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
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <Link href="/bridges" className="flex items-center gap-2 text-primary hover:underline text-sm font-medium">
        <ChevronLeft className="h-4 w-4" />
        Back to Directory
      </Link>

      <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
              {bridge.state}
            </Badge>
            <Badge variant="secondary">Completed {bridge.completion_year}</Badge>
          </div>
          <h1 className="text-4xl font-bold font-headline text-primary">{bridge.name}</h1>
          <div className="flex items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Waves className="h-4 w-4" />
              <span>{bridge.river ? `River: ${bridge.river}` : 'Infrastructure Project'}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-border">
          <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <div>
            <div className="text-xs font-bold text-muted-foreground uppercase">Builder</div>
            <Link href={`/companies/${company?.id}`} className="font-bold text-primary hover:underline">
              {company?.name}
            </Link>
          </div>
        </div>
      </div>

      {/* Visual Audit Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <MapIcon className="h-5 w-5 text-primary" />
              Satellite Visual Audit
            </CardTitle>
            <Link href="/map" className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
              Interactive Map <Maximize2 className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="aspect-video relative rounded-xl overflow-hidden border border-border bg-muted">
              <iframe
                src={`https://www.google.com/maps?q=${bridge.lat},${bridge.lng}&z=16&t=k&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                className="grayscale-[30%] brightness-90"
              />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="text-[10px] text-muted-foreground font-bold uppercase">Lat</div>
                <div className="text-sm font-medium">{bridge.lat}</div>
              </div>
              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="text-[10px] text-muted-foreground font-bold uppercase">Lng</div>
                <div className="text-sm font-medium">{bridge.lng}</div>
              </div>
              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="text-[10px] text-muted-foreground font-bold uppercase">Audit Frequency</div>
                <div className="text-sm font-medium">Monthly</div>
              </div>
              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="text-[10px] text-muted-foreground font-bold uppercase">Confidence</div>
                <div className="text-sm font-medium">98.2%</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Ground Reality
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {bridgeIncidents.length > 0 ? (
              <div className="space-y-4">
                {bridgeIncidents.map(incident => (
                  <div key={incident.id} className="p-4 bg-destructive/5 border border-destructive/10 rounded-lg space-y-3">
                    <div className="flex justify-between items-start">
                      <Badge variant="destructive" className="capitalize">{incident.type}</Badge>
                      <div className="text-xs text-muted-foreground font-medium">{new Date(incident.date).toLocaleDateString()}</div>
                    </div>
                    {incident.image_url && (
                      <div className="relative h-32 rounded-lg overflow-hidden border border-destructive/20">
                        <Image src={incident.image_url} fill alt="Damage report" className="object-cover" />
                      </div>
                    )}
                    <p className="text-sm leading-tight">{incident.description}</p>
                    <a 
                      href={incident.source_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline pt-2"
                    >
                      <ExternalLink className="h-3 w-3" /> View Source Report
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle2 className="h-10 w-10 text-[#4CCD38] mx-auto mb-3 opacity-60" />
                <p className="text-sm font-medium text-muted-foreground">No structural issues detected via satellite or news data.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-primary/5">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Timeline & Delivery
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground uppercase font-bold">Planned Duration</div>
                <div className="text-lg font-medium">{bridge.planned_duration_months} Months</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground uppercase font-bold">Actual Duration</div>
                <div className="text-lg font-medium">{bridge.actual_duration_months} Months</div>
              </div>
            </div>

            <div className={cn(
              "p-4 rounded-lg flex items-center justify-between",
              delayMonths <= 0 ? "bg-[#4CCD38]/10" : "bg-status-warning/10"
            )}>
              <div className="text-sm font-medium">Project Delay</div>
              <div className={cn(
                "text-xl font-bold",
                delayMonths <= 0 ? "text-[#4CCD38]" : "text-[#d1a31b]"
              )}>
                {delayMonths <= 0 ? "On Time" : `+${delayMonths} Months`}
              </div>
            </div>

            <div className="text-xs text-muted-foreground border-t pt-4">
              Work commenced in <span className="font-bold">{bridge.start_year}</span> and was inaugurated in <span className="font-bold">{bridge.completion_year}</span>.
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-secondary/10">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <IndianRupee className="h-5 w-5 text-secondary" />
              Financial Report
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground uppercase font-bold">Estimated Cost</div>
                <div className="text-lg font-medium">₹{bridge.estimated_cost_crore} Cr</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground uppercase font-bold">Actual Cost</div>
                <div className="text-lg font-medium">₹{bridge.actual_cost_crore} Cr</div>
              </div>
            </div>

            <div className={cn(
              "p-4 rounded-lg flex items-center justify-between",
              costOverrunPercent <= 5 ? "bg-[#4CCD38]/10" : "bg-destructive/10"
            )}>
              <div className="text-sm font-medium">Cost Overrun</div>
              <div className={cn(
                "text-xl font-bold",
                costOverrunPercent <= 5 ? "text-[#4CCD38]" : "text-destructive"
              )}>
                {costOverrunPercent.toFixed(1)}%
              </div>
            </div>

            <div className="text-xs text-muted-foreground border-t pt-4">
              Calculated based on initially sanctioned DPR vs final project cost.
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Verified Data Sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bridgeSources.length > 0 ? bridgeSources.map(source => (
                <a 
                  key={source.id}
                  href={source.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "p-2 rounded bg-white",
                      source.source_type === "government" ? "text-primary" : "text-secondary"
                    )}>
                      {source.source_type === "government" ? <ShieldCheck className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                    </div>
                    <div>
                      <div className="text-sm font-medium capitalize">{source.source_type} Data</div>
                      <div className="text-[10px] text-muted-foreground truncate max-w-[150px]">{source.source_url}</div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              )) : (
                <p className="text-sm text-muted-foreground text-center py-4">Data compiled from public record reports.</p>
              )}
            </div>
            <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-100 flex gap-2">
              <AlertCircle className="h-4 w-4 text-yellow-600 shrink-0" />
              <p className="text-[10px] text-yellow-700">
                Satellite data and incident logs are updated periodically. Visual discrepancies in construction phases may occur during monsoon seasons.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
