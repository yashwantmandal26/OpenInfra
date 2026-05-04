import { COMPANIES, BRIDGES, INCIDENTS } from "@/app/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Building2, 
  ChevronLeft, 
  MapPin, 
  TrendingUp,
  History,
  CheckCircle2,
  AlertCircle,
  LayoutGrid
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";

export default function CompanyProfilePage({ params }: { params: { id: string } }) {
  const company = COMPANIES.find(c => c.id === params.id);
  if (!company) notFound();

  const companyBridges = BRIDGES.filter(b => b.company_id === company.id);
  const incidentRate = (company.incident_count / company.total_projects) * 100;
  
  const projectsWithIncidents = companyBridges.filter(b => 
    INCIDENTS.some(i => i.bridge_id === b.id)
  ).length;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <Link href="/companies" className="flex items-center gap-2 text-primary hover:underline text-sm font-medium">
        <ChevronLeft className="h-4 w-4" />
        Back to Rankings
      </Link>

      <div className="flex flex-col md:flex-row items-center gap-6 p-8 bg-white rounded-2xl shadow-sm border border-border">
        <div className="h-24 w-24 rounded-2xl bg-primary/5 flex items-center justify-center border border-primary/10">
          <Building2 className="h-12 w-12 text-primary" />
        </div>
        <div className="flex-1 text-center md:text-left space-y-2">
          <h1 className="text-4xl font-bold font-headline text-primary">{company.name}</h1>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <History className="h-4 w-4" />
              <span>{company.total_projects} Lifetime Projects</span>
            </div>
            <div className="flex items-center gap-1.5">
              <LayoutGrid className="h-4 w-4" />
              <span>{companyBridges.length} Tracked in App</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center p-4 bg-muted/30 rounded-xl min-w-[150px]">
          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Incident Rate</div>
          <div className={cn(
            "text-3xl font-black",
            incidentRate === 0 ? "text-[#4CCD38]" : "text-destructive"
          )}>
            {incidentRate.toFixed(1)}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-secondary" />
                Safety Performance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Clean Record Projects</span>
                  <span className="font-bold text-[#4CCD38]">{company.total_projects - company.incident_count}</span>
                </div>
                <div className="w-full h-3 bg-muted rounded-full overflow-hidden flex">
                  <div 
                    className="h-full bg-[#4CCD38]" 
                    style={{ width: `${((company.total_projects - company.incident_count) / company.total_projects) * 100}%` }} 
                  />
                  <div 
                    className="h-full bg-destructive" 
                    style={{ width: `${(company.incident_count / company.total_projects) * 100}%` }} 
                  />
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Reported Incidents</span>
                  <span className="font-bold text-destructive">{company.incident_count}</span>
                </div>
              </div>

              <div className="p-4 bg-muted/20 rounded-lg">
                <h4 className="text-xs font-bold uppercase text-muted-foreground tracking-widest mb-2">Performance Verdict</h4>
                {incidentRate === 0 ? (
                  <p className="text-sm font-medium text-[#2a7a21]">This company maintains a flawless record based on verified data available.</p>
                ) : incidentRate < 5 ? (
                  <p className="text-sm font-medium text-[#d1a31b]">Minor incidents reported. Generally high reliability with some safety concerns.</p>
                ) : (
                  <p className="text-sm font-medium text-destructive">Significant safety incidents recorded. Transparency and caution advised.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-headline text-primary">Bridge Portfolio</h2>
            <Badge variant="outline" className="border-primary/20 text-primary">
              {companyBridges.length} Projects
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {companyBridges.map(bridge => {
              const hasIncident = INCIDENTS.some(i => i.bridge_id === bridge.id);
              
              return (
                <Link key={bridge.id} href={`/bridges/${bridge.id}`}>
                  <Card className="h-full border border-border/50 shadow-none hover:border-primary/50 hover:bg-primary/5 transition-all">
                    <CardContent className="p-5 flex justify-between items-center">
                      <div className="space-y-1">
                        <div className="text-sm font-bold text-primary truncate max-w-[200px]">{bridge.name}</div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {bridge.state} | {bridge.completion_year}
                        </div>
                      </div>
                      {hasIncident ? (
                        <AlertCircle className="h-5 w-5 text-destructive" />
                      ) : (
                        <CheckCircle2 className="h-5 w-5 text-[#4CCD38]" />
                      )}
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          {companyBridges.length === 0 && (
            <div className="text-center py-12 bg-muted/10 rounded-xl border border-dashed border-border">
              <Building2 className="h-10 w-10 text-muted-foreground mx-auto mb-2 opacity-30" />
              <p className="text-sm text-muted-foreground">No specific project data listed in our directory yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
