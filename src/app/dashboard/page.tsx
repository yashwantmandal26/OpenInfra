import { BRIDGES, COMPANIES, INCIDENTS } from "../data/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Building2, 
  MapPin, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowUpRight,
  TrendingUp,
  Clock,
  Route,
  Activity,
  ShieldCheck,
  Zap
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const totalProjects = BRIDGES.length;
  const projectsWithIncidents = new Set(INCIDENTS.map(i => i.bridge_id)).size;
  const safeProjects = totalProjects - projectsWithIncidents;
  const totalCompanies = COMPANIES.length;

  const averageCostOverrun = BRIDGES.reduce((acc, b) => {
    const overrun = ((b.actual_cost_crore - b.estimated_cost_crore) / b.estimated_cost_crore) * 100;
    return acc + overrun;
  }, 0) / totalProjects;

  const averageDelayMonths = BRIDGES.reduce((acc, b) => {
    return acc + (b.actual_duration_months - b.planned_duration_months);
  }, 0) / totalProjects;

  return (
    <div className="space-y-8 md:space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      <header className="space-y-4 text-center lg:text-left px-1">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full border border-primary/10 text-primary text-xs md:text-sm font-bold">
          <Zap className="h-4 w-4" /> 
          Verified Infrastructure Accountability
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-headline text-primary dark:text-foreground tracking-tight leading-[1.1]">
          OpenInfra: Public Infrastructure Watch
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed mx-auto lg:mx-0">
          Tracking the accountability, financial efficiency, and safety records of 30+ major bridges and highways across the Indian subcontinent.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="border-none shadow-sm bg-card hover:shadow-md transition-all rounded-[2rem]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-black text-muted-foreground uppercase tracking-widest">Total Assets</CardTitle>
            <MapPin className="h-5 w-5 text-primary opacity-50" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl md:text-4xl font-black text-primary dark:text-foreground tracking-tighter">
              {totalProjects}
            </div>
            <p className="text-[11px] font-bold text-muted-foreground mt-1 uppercase">Bridges & Roads</p>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-sm bg-card hover:shadow-md transition-all rounded-[2rem]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-black text-muted-foreground uppercase tracking-widest">Contractors</CardTitle>
            <Building2 className="h-5 w-5 text-primary opacity-50" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl md:text-4xl font-black text-primary dark:text-foreground tracking-tighter">
              {totalCompanies}
            </div>
            <p className="text-[11px] font-bold text-muted-foreground mt-1 uppercase">Firms Monitored</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-card hover:shadow-md transition-all rounded-[2rem]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-black text-muted-foreground uppercase tracking-widest">Incident Rate</CardTitle>
            <AlertTriangle className="h-5 w-5 text-destructive opacity-50" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl md:text-4xl font-black text-destructive tracking-tighter">
              {((projectsWithIncidents / totalProjects) * 100).toFixed(1)}%
            </div>
            <p className="text-[11px] font-bold text-muted-foreground mt-1 uppercase">{projectsWithIncidents} Failures</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-card hover:shadow-md transition-all rounded-[2rem]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-black text-muted-foreground uppercase tracking-widest">Integrity Score</CardTitle>
            <ShieldCheck className="h-5 w-5 text-[#4CCD38] opacity-50" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl md:text-4xl font-black text-[#4CCD38] tracking-tighter">
              {((safeProjects / totalProjects) * 100).toFixed(0)}%
            </div>
            <p className="text-[11px] font-bold text-muted-foreground mt-1 uppercase">Fault-free Operation</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm bg-card overflow-hidden rounded-[2.5rem]">
          <CardHeader className="bg-muted/30 border-b border-border p-6 md:p-8">
            <CardTitle className="text-xl font-black flex items-center gap-3">
              <Activity className="h-6 w-6 text-primary dark:text-foreground" />
              Efficiency Index
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col p-6 bg-destructive/5 rounded-[2rem] border border-destructive/10">
                <div className="text-[11px] font-black text-destructive uppercase tracking-widest mb-2">Cost Overrun</div>
                <div className="text-3xl md:text-4xl font-black text-destructive tracking-tighter">+{averageCostOverrun.toFixed(1)}%</div>
                <div className="text-[11px] text-muted-foreground mt-2 font-bold">BUDGET DISCREPANCY (AVG)</div>
              </div>
              
              <div className="flex flex-col p-6 bg-primary/5 rounded-[2rem] border border-primary/10">
                <div className="text-[11px] font-black text-primary dark:text-foreground uppercase tracking-widest mb-2">Time Delay</div>
                <div className="text-3xl md:text-4xl font-black text-primary dark:text-foreground tracking-tighter">+{averageDelayMonths.toFixed(0)} Months</div>
                <div className="text-[11px] text-muted-foreground mt-2 font-bold">AVG DELAY PAST DEADLINE</div>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <div className="flex items-center justify-between mb-4 px-2">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Recent Audit Highlights</h4>
                <Link href="/bridges" className="text-xs font-black text-primary dark:text-foreground hover:underline uppercase tracking-widest">View All</Link>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {BRIDGES.slice(0, 4).map(project => (
                  <Link 
                    key={project.id} 
                    href={`/bridges/${project.id}`}
                    className="flex items-center justify-between p-4 hover:bg-muted/50 rounded-2xl transition-all group border border-transparent hover:border-border"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary dark:text-foreground group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                        {project.type === 'bridge' ? <Clock className="h-5 w-5" /> : <Route className="h-5 w-5" />}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-black text-primary dark:text-foreground group-hover:underline truncate">{project.name}</div>
                        <div className="text-[11px] text-muted-foreground font-black uppercase tracking-tight">{project.state} • {project.type}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary dark:group-hover:text-foreground group-hover:translate-x-1 transition-all shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-card overflow-hidden rounded-[2.5rem]">
          <CardHeader className="bg-primary border-b border-primary-foreground/10 p-6 md:p-8">
            <CardTitle className="text-xl font-black text-primary-foreground flex items-center gap-3">
              <TrendingUp className="h-6 w-6" />
              Contractor Rankings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 p-6 md:p-8">
            {COMPANIES.sort((a, b) => b.total_projects - a.total_projects).slice(0, 6).map((company, index) => (
              <Link 
                key={company.id} 
                href={`/companies/${company.id}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center text-primary dark:text-foreground font-black text-sm group-hover:bg-primary/10 transition-colors shadow-sm shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-black truncate group-hover:text-primary dark:group-hover:text-foreground transition-colors">{company.name}</div>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{company.total_projects} Audits</div>
                </div>
                <div className={cn(
                  "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shrink-0",
                  company.incident_count === 0 ? "bg-[#4CCD38]/10 text-[#4CCD38]" : "bg-destructive/10 text-destructive"
                )}>
                  {company.incident_count === 0 ? "Clean" : `${company.incident_count} Hits`}
                </div>
              </Link>
            ))}
            <Link 
              href="/companies" 
              className="flex items-center justify-center gap-2 w-full py-4 mt-2 bg-primary/5 rounded-2xl text-[11px] text-primary dark:text-foreground font-black uppercase tracking-widest hover:bg-primary/10 transition-all border border-primary/10"
            >
              Full Accountability Table <ArrowUpRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
