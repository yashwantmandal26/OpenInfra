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
  Route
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold font-headline text-primary tracking-tight">
          OpenInfra: Infrastructure Transparency Portal
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Tracking accountability, performance, and safety records of bridges and roads across India.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Projects Tracked</CardTitle>
            <MapPin className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProjects}</div>
            <p className="text-xs text-muted-foreground mt-1">Bridges & Roads</p>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Companies</CardTitle>
            <Building2 className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCompanies}</div>
            <p className="text-xs text-muted-foreground mt-1">Leading contractors</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Incident Rate</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{((projectsWithIncidents / totalProjects) * 100).toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-1">{projectsWithIncidents} failures/damages</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Safety Index</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-[#4CCD38]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{((safeProjects / totalProjects) * 100).toFixed(0)}%</div>
            <p className="text-xs text-muted-foreground mt-1">Pristine project records</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-secondary" />
              Efficiency Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
              <div className="space-y-1">
                <div className="text-sm font-medium">Average Cost Overrun</div>
                <div className="text-xs text-muted-foreground">Budget vs Final Expenditure</div>
              </div>
              <div className="text-2xl font-bold text-destructive">+{averageCostOverrun.toFixed(1)}%</div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
              <div className="space-y-1">
                <div className="text-sm font-medium">Average Project Delay</div>
                <div className="text-xs text-muted-foreground">Months past initial deadline</div>
              </div>
              <div className="text-2xl font-bold text-secondary">{averageDelayMonths.toFixed(0)} Months</div>
            </div>

            <div className="pt-4 border-t border-border">
              <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider text-muted-foreground">Recent Infrastructure</h4>
              <div className="space-y-3">
                {BRIDGES.slice(0, 3).map(project => (
                  <Link 
                    key={project.id} 
                    href={`/bridges/${project.id}`}
                    className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      {project.type === 'bridge' ? <Clock className="h-4 w-4 text-secondary" /> : <Route className="h-4 w-4 text-secondary" />}
                      <div>
                        <div className="text-sm font-medium group-hover:text-primary transition-colors">{project.name}</div>
                        <div className="text-xs text-muted-foreground">{project.state} | {project.type}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              Contractor Rankings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {COMPANIES.sort((a, b) => b.total_projects - a.total_projects).slice(0, 5).map((company, index) => (
              <Link 
                key={company.id} 
                href={`/companies/${company.id}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate group-hover:text-primary transition-colors">{company.name}</div>
                  <div className="text-xs text-muted-foreground">{company.total_projects} Projects</div>
                </div>
                <div className={cn(
                  "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                  company.incident_count === 0 ? "bg-[#4CCD38]/10 text-[#4CCD38]" : "bg-destructive/10 text-destructive"
                )}>
                  {company.incident_count === 0 ? "Clean" : `${company.incident_count} Incidents`}
                </div>
              </Link>
            ))}
            <Link 
              href="/companies" 
              className="block w-full text-center py-2 mt-4 text-sm text-primary font-semibold hover:underline"
            >
              Full Accountability Table
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
