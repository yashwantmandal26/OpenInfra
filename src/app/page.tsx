import { BRIDGES, COMPANIES, INCIDENTS } from "./data/mock-data";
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

export default function Home() {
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
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="space-y-4 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full border border-primary/10 text-primary text-sm font-bold">
          <Zap className="h-4 w-4" /> 
          Verified Infrastructure Accountability
        </div>
        <h1 className="text-5xl md:text-6xl font-black font-headline text-primary tracking-tight leading-[1.1]">
          OpenInfra: Public Infrastructure Watch
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
          Tracking the accountability, financial efficiency, and safety records of 30+ major bridges and highways across the Indian subcontinent.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-white hover:shadow-md transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Total Assets</CardTitle>
            <MapPin className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-primary">{totalProjects}</div>
            <p className="text-xs font-medium text-muted-foreground mt-1">Bridges & Road Networks</p>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-sm bg-white hover:shadow-md transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Contractors</CardTitle>
            <Building2 className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-primary">{totalCompanies}</div>
            <p className="text-xs font-medium text-muted-foreground mt-1">Active Firms Monitored</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white hover:shadow-md transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Incident Rate</CardTitle>
            <AlertTriangle className="h-5 w-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-destructive">{((projectsWithIncidents / totalProjects) * 100).toFixed(1)}%</div>
            <p className="text-xs font-medium text-muted-foreground mt-1">{projectsWithIncidents} Critical Failures</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white hover:shadow-md transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Integrity Score</CardTitle>
            <ShieldCheck className="h-5 w-5 text-[#4CCD38]" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-[#4CCD38]">{((safeProjects / totalProjects) * 100).toFixed(0)}%</div>
            <p className="text-xs font-medium text-muted-foreground mt-1">Fault-free Operation</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="bg-muted/30 border-b border-border">
            <CardTitle className="text-xl font-black flex items-center gap-2">
              <Activity className="h-6 w-6 text-primary" />
              Efficiency Index
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col p-6 bg-destructive/5 rounded-2xl border border-destructive/10">
                <div className="text-sm font-bold text-destructive uppercase tracking-widest mb-1">Cost Overrun</div>
                <div className="text-4xl font-black text-destructive">+{averageCostOverrun.toFixed(1)}%</div>
                <div className="text-xs text-muted-foreground mt-2">Budget Discrepancy (Avg)</div>
              </div>
              
              <div className="flex flex-col p-6 bg-primary/5 rounded-2xl border border-primary/10">
                <div className="text-sm font-bold text-primary uppercase tracking-widest mb-1">Time Delay</div>
                <div className="text-4xl font-black text-primary">+{averageDelayMonths.toFixed(0)}mo</div>
                <div className="text-xs text-muted-foreground mt-2">Months Past Deadline (Avg)</div>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <div className="flex items-center justify-between mb-4 px-2">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Recent Audit Highlights</h4>
                <Link href="/bridges" className="text-xs font-bold text-primary hover:underline">View All</Link>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {BRIDGES.slice(0, 4).map(project => (
                  <Link 
                    key={project.id} 
                    href={`/bridges/${project.id}`}
                    className="flex items-center justify-between p-4 hover:bg-muted/50 rounded-2xl transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        {project.type === 'bridge' ? <Clock className="h-5 w-5" /> : <Route className="h-5 w-5" />}
                      </div>
                      <div>
                        <div className="text-sm font-black text-primary group-hover:underline">{project.name}</div>
                        <div className="text-xs text-muted-foreground font-medium">{project.state} • {project.type}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="bg-primary border-b border-primary-foreground/10">
            <CardTitle className="text-xl font-black text-white flex items-center gap-2">
              <TrendingUp className="h-6 w-6" />
              Contractor Rankings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 pt-6">
            {COMPANIES.sort((a, b) => b.total_projects - a.total_projects).slice(0, 6).map((company, index) => (
              <Link 
                key={company.id} 
                href={`/companies/${company.id}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center text-primary font-black text-sm group-hover:bg-primary/10 transition-colors">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-black truncate group-hover:text-primary transition-colors">{company.name}</div>
                  <div className="text-xs font-bold text-muted-foreground">{company.total_projects} Active Audits</div>
                </div>
                <div className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-black uppercase",
                  company.incident_count === 0 ? "bg-[#4CCD38]/10 text-[#4CCD38]" : "bg-destructive/10 text-destructive"
                )}>
                  {company.incident_count === 0 ? "Clean" : `${company.incident_count} Hits`}
                </div>
              </Link>
            ))}
            <Link 
              href="/companies" 
              className="flex items-center justify-center gap-2 w-full py-4 mt-2 bg-primary/5 rounded-2xl text-sm text-primary font-black hover:bg-primary/10 transition-all"
            >
              Full Accountability Table <ArrowUpRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
