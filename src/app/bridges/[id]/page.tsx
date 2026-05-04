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
  ShieldCheck
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";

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

      <div className="flex flex-col md:flex-row justify-between items-start gap-6">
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
              <span>River: {bridge.river}</span>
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

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Incident Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            {bridgeIncidents.length > 0 ? (
              <div className="space-y-4">
                {bridgeIncidents.map(incident => (
                  <div key={incident.id} className="p-4 bg-destructive/5 border border-destructive/10 rounded-lg space-y-2">
                    <div className="flex justify-between items-start">
                      <Badge variant="destructive" className="capitalize">{incident.type}</Badge>
                      <div className="text-xs text-muted-foreground font-medium">{new Date(incident.date).toLocaleDateString()}</div>
                    </div>
                    <p className="text-sm">{incident.description}</p>
                    <a 
                      href={incident.source_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline pt-2"
                    >
                      <ExternalLink className="h-3 w-3" /> View Incident Source
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle2 className="h-10 w-10 text-[#4CCD38] mx-auto mb-3 opacity-60" />
                <p className="text-sm font-medium text-muted-foreground">No incidents have been reported for this bridge.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Verified Sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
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
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-100 flex gap-2">
                <AlertCircle className="h-4 w-4 text-yellow-600 shrink-0" />
                <p className="text-[10px] text-yellow-700">
                  Data displayed is manually verified. If you notice a discrepancy, please contact BridgeLens support.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
