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

  // Sort bridges by year descending (newest first)
  const companyBridges = BRIDGES.filter(b => b.company_id === company.id)
    .sort((a, b) => b.completion_year - a.completion_year);

  const incidentRate = (company.incident_count / company.total_projects) * 100;
  
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <Link href="/companies" className="flex items-center gap-2 text-primary hover:underline text-sm font-black uppercase tracking-widest">
        <ChevronLeft className="h-4 w-4" />
        Back to Rankings
      </Link>

      <div className="flex flex-col md:flex-row items-center gap-6 p-8 bg-white rounded-[2rem] shadow-sm border border-border">
        <div className="h-24 w-24 rounded-2xl bg-primary/5 flex items-center justify-center border border-primary/10">
          <Building2 className="h-12 w-12 text-primary" />
        </div>
        <div className="flex-1 text-center md:text-left space-y-2">
          <h1 className="text-4xl font-black font-headline text-primary tracking-tighter">{company.name}</h1>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-muted-foreground font-bold">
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
        <div className="flex flex-col items-center p-6 bg-muted/30 rounded-[2rem] min-w-[180px]">
          <div className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">Incident Rate</div>
          <div className={cn(
            "text-4xl font-black",
            incidentRate === 0 ? "text-[#4CCD38]" : "text-destructive"
          )}>
            {incidentRate.toFixed(1)}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-black flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-secondary" />
                Safety Audit
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest">
                  <span className="text-muted-foreground">Stable Assets</span>
                  <span className="text-[#4CCD38]">{company.total_projects - company.incident_count}</span>
                </div>
                <div className="w-full h-4 bg-muted rounded-full overflow-hidden flex shadow-inner">
                  <div 
                    className="h-full bg-[#4CCD38]" 
                    style={{ width: `${((company.total_projects - company.incident_count) / company.total_projects) * 100}%` }} 
                  />
                  <div 
                    className="h-full bg-destructive" 
                    style={{ width: `${(company.incident_count / company.total_projects) * 100}%` }} 
                  />
                </div>
                <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest">
                  <span className="text-muted-foreground">Reported Failures</span>
                  <span className="text-destructive">{company.incident_count}</span>
                </div>
              </div>

              <div className="p-6 bg-muted/20 rounded-[2rem] border border-border/50">
                <h4 className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em] mb-3">Audit Verdict</h4>
                {incidentRate === 0 ? (
                  <p className="text-sm font-bold text-[#2a7a21] leading-relaxed">Flawless structural integrity maintained across monitored history.</p>
                ) : incidentRate < 5 ? (
                  <p className="text-sm font-bold text-[#d1a31b] leading-relaxed">Minor operational discrepancies. Generally reliable execution.</p>
                ) : (
                  <p className="text-sm font-bold text-destructive leading-relaxed">Critical safety indicators triggered. High accountability risk profile.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black font-headline text-primary">Bridge & Road Portfolio</h2>
            <Badge variant="outline" className="border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest px-3">
              {companyBridges.length} Tracked
            </Badge>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {companyBridges.map((bridge, index) => {
              const hasIncident = INCIDENTS.some(i => i.bridge_id === bridge.id);
              
              return (
                <Link key={bridge.id} href={`/bridges/${bridge.id}`}>
                  <Card className="border border-border/50 shadow-sm hover:border-primary/50 hover:bg-primary/5 transition-all rounded-[1.5rem] group">
                    <CardContent className="p-6 flex justify-between items-center">
                      <div className="flex items-center gap-6">
                        <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center font-black text-xs text-muted-foreground group-hover:bg-primary group-hover:text-white transition-colors">
                          {String(index + 1).padStart(2, '0')}
                        </div>
                        <div className="space-y-1">
                          <div className="text-lg font-black text-primary group-hover:underline">{bridge.name}</div>
                          <div className="flex items-center gap-3 text-xs font-bold text-muted-foreground">
                            <MapPin className="h-3.5 w-3.5 text-secondary" />
                            {bridge.state} <span className="text-muted-foreground/30">|</span> Completed {bridge.completion_year}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {hasIncident ? (
                          <div className="flex items-center gap-2 text-destructive font-black text-[10px] uppercase tracking-widest">
                            <AlertCircle className="h-5 w-5" />
                            Incident Reported
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-[#4CCD38] font-black text-[10px] uppercase tracking-widest">
                            <CheckCircle2 className="h-5 w-5" />
                            Operational
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          {companyBridges.length === 0 && (
            <div className="text-center py-20 bg-muted/10 rounded-[2.5rem] border border-dashed border-border">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-sm font-black text-muted-foreground uppercase tracking-widest">Portfolio Empty</p>
              <p className="text-[11px] text-muted-foreground mt-1">No tracked project audits available for this contractor yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}