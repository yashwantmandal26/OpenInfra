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
  LayoutGrid,
  Calendar,
  User,
  MapPinned,
  Info
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";

export default async function CompanyProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const company = COMPANIES.find(c => c.id === id);
  if (!company) notFound();

  // Sort bridges by year descending (newest first)
  const companyBridges = BRIDGES.filter(b => b.company_id === company.id)
    .sort((a, b) => b.completion_year - a.completion_year);

  const incidentRate = (company.incident_count / company.total_projects) * 100;
  
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500 max-w-7xl mx-auto">
      <Link href="/companies" className="flex items-center gap-2 text-primary dark:text-foreground hover:underline text-xs font-black uppercase tracking-widest">
        <ChevronLeft className="h-4 w-4" />
        Back to Rankings
      </Link>

      <div className="flex flex-col md:flex-row items-center gap-8 p-10 bg-card rounded-[3rem] shadow-sm border border-border">
        <div className="h-28 w-28 rounded-[2rem] bg-primary/5 flex items-center justify-center border border-primary/10 shadow-inner">
          <Building2 className="h-14 w-14 text-primary" />
        </div>
        <div className="flex-1 text-center md:text-left space-y-3">
          <h1 className="text-4xl md:text-5xl font-black font-headline text-primary dark:text-foreground tracking-tighter leading-tight">{company.name}</h1>
          <div className="flex flex-wrap justify-center md:justify-start gap-6 text-muted-foreground font-bold text-sm">
            <div className="flex items-center gap-2">
              <History className="h-4.5 w-4.5 text-primary/60" />
              <span>{company.total_projects} Lifetime Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <LayoutGrid className="h-4.5 w-4.5 text-primary/60" />
              <span>{companyBridges.length} Tracked Assets</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center p-8 bg-muted/30 rounded-[2.5rem] min-w-[220px] border border-border/50">
          <div className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-2">Audit Risk Profile</div>
          <div className={cn(
            "text-5xl font-black tracking-tighter",
            incidentRate === 0 ? "text-[#4CCD38]" : "text-destructive"
          )}>
            {incidentRate.toFixed(1)}%
          </div>
          <div className="text-[10px] font-bold text-muted-foreground mt-2 uppercase">Incident Rate</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-xl rounded-[2.5rem] bg-card overflow-hidden">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-xl font-black flex items-center gap-3">
                <Info className="h-6 w-6 text-primary" />
                Executive Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-4 space-y-6">
              {company.description && (
                <p className="text-sm font-bold text-muted-foreground leading-relaxed italic">
                  "{company.description}"
                </p>
              )}
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-2xl border border-border/50">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Founded</div>
                    <div className="text-sm font-black text-primary dark:text-foreground">{company.founded || "N/A"}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-2xl border border-border/50">
                  <User className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Leadership / CEO</div>
                    <div className="text-sm font-black text-primary dark:text-foreground">{company.ceo || "N/A"}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-2xl border border-border/50">
                  <MapPinned className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Headquarters</div>
                    <div className="text-sm font-black text-primary dark:text-foreground">{company.headquarters || "N/A"}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-[2.5rem] bg-card overflow-hidden">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-xl font-black flex items-center gap-3">
                <TrendingUp className="h-6 w-6 text-secondary" />
                Safety Audit
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-4 space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-widest">
                  <span className="text-muted-foreground">Stable Assets</span>
                  <span className="text-[#4CCD38]">{company.total_projects - company.incident_count}</span>
                </div>
                <div className="w-full h-5 bg-muted rounded-full overflow-hidden flex shadow-inner">
                  <div 
                    className="h-full bg-[#4CCD38]" 
                    style={{ width: `${((company.total_projects - company.incident_count) / company.total_projects) * 100}%` }} 
                  />
                  <div 
                    className="h-full bg-destructive" 
                    style={{ width: `${(company.incident_count / company.total_projects) * 100}%` }} 
                  />
                </div>
                <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-widest">
                  <span className="text-muted-foreground">Reported Failures</span>
                  <span className="text-destructive">{company.incident_count}</span>
                </div>
              </div>

              <div className="p-6 bg-muted/40 rounded-[2rem] border border-border/50 shadow-inner">
                <h4 className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em] mb-3">Audit Verdict</h4>
                {incidentRate === 0 ? (
                  <p className="text-sm font-bold text-[#4CCD38] leading-relaxed">Flawless structural integrity maintained across monitored history.</p>
                ) : incidentRate < 5 ? (
                  <p className="text-sm font-bold text-status-warning leading-relaxed">Minor operational discrepancies. Generally reliable execution.</p>
                ) : (
                  <p className="text-sm font-bold text-destructive leading-relaxed">Critical safety indicators triggered. High-risk accountability profile.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-4">
            <h2 className="text-3xl font-black font-headline text-primary dark:text-foreground tracking-tight">Project Portfolio</h2>
            <Badge variant="outline" className="border-primary/20 text-primary dark:text-foreground font-black uppercase text-[11px] tracking-widest px-4 py-1 rounded-full">
              {companyBridges.length} Audited Assets
            </Badge>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {companyBridges.map((bridge, index) => {
              const hasIncident = INCIDENTS.some(i => i.bridge_id === bridge.id);
              
              return (
                <Link key={bridge.id} href={`/bridges/${bridge.id}`}>
                  <Card className="border border-border/50 shadow-sm hover:border-primary/50 hover:bg-primary/5 dark:hover:bg-primary/10 transition-all rounded-[2rem] group bg-card overflow-hidden">
                    <CardContent className="p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                      <div className="flex items-center gap-6">
                        <div className="h-14 w-14 rounded-2xl bg-muted flex items-center justify-center font-black text-sm text-muted-foreground group-hover:bg-primary group-hover:text-white transition-all shadow-inner shrink-0">
                          {String(index + 1).padStart(2, '0')}
                        </div>
                        <div className="space-y-1.5">
                          <div className="text-xl font-black text-primary dark:text-foreground group-hover:underline leading-tight">{bridge.name}</div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-secondary" />
                              {bridge.state}
                            </div>
                            <span className="hidden sm:inline text-muted-foreground/30">|</span>
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-primary/60" />
                              Completed {bridge.completion_year}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 w-full sm:w-auto justify-end pt-4 sm:pt-0 border-t sm:border-none border-border">
                        {hasIncident ? (
                          <div className="flex items-center gap-2 text-destructive font-black text-[11px] uppercase tracking-widest bg-destructive/5 px-4 py-2 rounded-full border border-destructive/10">
                            <AlertCircle className="h-4 w-4" />
                            Incident
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-[#4CCD38] font-black text-[11px] uppercase tracking-widest bg-[#4CCD38]/5 px-4 py-2 rounded-full border border-[#4CCD38]/10">
                            <CheckCircle2 className="h-4 w-4" />
                            Stable
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}