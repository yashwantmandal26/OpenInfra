
"use client";

import { COMPANIES } from "../data/mock-data";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Trophy, ShieldCheck, AlertCircle, Building2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

export default function CompaniesPage() {
  const sortedCompanies = [...COMPANIES].sort((a, b) => {
    const rateA = a.incident_count / a.total_projects;
    const rateB = b.incident_count / b.total_projects;
    if (rateA !== rateB) return rateA - rateB;
    return b.total_projects - a.total_projects;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-7xl mx-auto pb-12">
      <div className="space-y-2 px-1">
        <h1 className="text-3xl md:text-4xl font-black font-headline text-primary dark:text-foreground tracking-tighter">Company Accountability Rankings</h1>
        <p className="text-muted-foreground font-medium text-base md:text-lg">Ranking infrastructure firms based on incident rate and total volume of completed projects.</p>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-card rounded-[2rem] shadow-xl border border-border overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent border-b border-border">
              <TableHead className="w-[100px] py-6 font-black uppercase text-[11px] tracking-widest text-center">Rank</TableHead>
              <TableHead className="py-6 font-black uppercase text-[11px] tracking-widest">Company Name</TableHead>
              <TableHead className="text-center py-6 font-black uppercase text-[11px] tracking-widest">Total Projects</TableHead>
              <TableHead className="text-center py-6 font-black uppercase text-[11px] tracking-widest">Incidents</TableHead>
              <TableHead className="text-center py-6 font-black uppercase text-[11px] tracking-widest">Incident Rate</TableHead>
              <TableHead className="text-right py-6 font-black uppercase text-[11px] tracking-widest pr-8">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedCompanies.map((company, index) => {
              const incidentRate = (company.incident_count / company.total_projects) * 100;
              
              return (
                <TableRow key={company.id} className="group transition-all duration-300 hover:bg-primary/[0.02]">
                  <TableCell className="py-6">
                    <div className={cn(
                      "w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-black mx-auto shadow-sm",
                      index === 0 ? "bg-yellow-100 text-yellow-700 ring-2 ring-yellow-200 dark:bg-yellow-900 dark:text-yellow-100 dark:ring-yellow-800" : 
                      index === 1 ? "bg-slate-100 text-slate-700 ring-2 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700" :
                      index === 2 ? "bg-orange-100 text-orange-700 ring-2 ring-orange-200 dark:bg-orange-900 dark:text-orange-100 dark:ring-orange-800" : "bg-muted/50 text-muted-foreground"
                    )}>
                      {index + 1}
                    </div>
                  </TableCell>
                  <TableCell className="p-0">
                    <Link 
                      href={`/companies/${company.id}`} 
                      className="flex items-center gap-3 px-4 py-6 font-black text-primary dark:text-foreground hover:text-primary/80 transition-colors h-full w-full group/link"
                    >
                      <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center group-hover/link:bg-primary/10 transition-colors">
                        <Building2 className="h-4 w-4" />
                      </div>
                      <span className="group-hover/link:underline underline-offset-4 decoration-2">{company.name}</span>
                    </Link>
                  </TableCell>
                  <TableCell className="text-center font-bold text-base text-muted-foreground">
                    {company.total_projects}
                  </TableCell>
                  <TableCell className="text-center">
                    {company.incident_count > 0 ? (
                      <Badge variant="destructive" className="bg-destructive/10 text-destructive border-none font-black text-[10px] uppercase px-3 py-1">
                        {company.incident_count} reported
                      </Badge>
                    ) : (
                      <Badge className="bg-status-success/10 text-status-success border-none font-black text-[10px] uppercase px-3 py-1">
                        None
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden shadow-inner">
                        <div 
                          className={cn("h-full transition-all duration-1000", incidentRate === 0 ? "bg-status-success" : "bg-destructive")}
                          style={{ width: `${Math.max(incidentRate, 2)}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-black text-primary dark:text-foreground tracking-tighter">{incidentRate.toFixed(1)}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    <Link href={`/companies/${company.id}`} className="inline-flex items-center gap-2 text-primary dark:text-foreground font-black text-xs uppercase tracking-widest hover:gap-3 transition-all">
                      Profile <ArrowRight className="h-4 w-4" />
                    </Link>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden space-y-4">
        {sortedCompanies.map((company, index) => {
          const incidentRate = (company.incident_count / company.total_projects) * 100;
          
          return (
            <Link key={company.id} href={`/companies/${company.id}`} className="block">
              <Card className="border-none shadow-sm hover:shadow-md transition-all active:scale-[0.98] bg-card rounded-[2rem] overflow-hidden">
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shadow-sm",
                        index === 0 ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-100" : 
                        index === 1 ? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-100" :
                        index === 2 ? "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-100" : "bg-muted text-muted-foreground"
                      )}>
                        {index + 1}
                      </div>
                      <h3 className="font-black text-primary dark:text-foreground text-lg">{company.name}</h3>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground/30" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1">
                      <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Projects</div>
                      <div className="font-bold text-primary dark:text-foreground">{company.total_projects}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Incidents</div>
                      <div className={cn("font-bold", company.incident_count > 0 ? "text-destructive" : "text-status-success")}>
                        {company.incident_count}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                      <span className="text-muted-foreground">Incident Rate</span>
                      <span className="text-primary dark:text-foreground">{incidentRate.toFixed(1)}%</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden shadow-inner">
                      <div 
                        className={cn("h-full", incidentRate === 0 ? "bg-status-success" : "bg-destructive")}
                        style={{ width: `${Math.max(incidentRate, 5)}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-card rounded-[2rem] border border-border shadow-sm flex items-start gap-4 hover:shadow-md transition-all">
          <div className="h-12 w-12 rounded-2xl bg-status-success/10 flex items-center justify-center shrink-0">
            <ShieldCheck className="h-6 w-6 text-status-success" />
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest text-status-success mb-1">Gold Standard</h4>
            <p className="text-xs text-muted-foreground leading-relaxed font-bold">Companies with 0% incident rate are highlighted as premium safe builders for public assets.</p>
          </div>
        </div>
        
        <div className="p-6 bg-card rounded-[2rem] border border-border shadow-sm flex items-start gap-4 hover:shadow-md transition-all">
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
            <Trophy className="h-6 w-6 text-primary dark:text-foreground" />
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest text-primary dark:text-foreground mb-1">Scale Leaders</h4>
            <p className="text-xs text-muted-foreground leading-relaxed font-bold">Rankings weight both failure rate and total project volume to prove consistent operational excellence.</p>
          </div>
        </div>

        <div className="p-6 bg-card rounded-[2rem] border border-border shadow-sm flex items-start gap-4 hover:shadow-md transition-all">
          <div className="h-12 w-12 rounded-2xl bg-destructive/10 flex items-center justify-center shrink-0">
            <AlertCircle className="h-6 w-6 text-destructive" />
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest text-destructive mb-1">Audit Protocol</h4>
            <p className="text-xs text-muted-foreground leading-relaxed font-bold">Incident rates are calculated based on publicly verified collapses and structural maintenance alerts.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
