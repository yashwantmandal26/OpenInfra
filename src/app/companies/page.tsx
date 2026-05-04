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

export default function CompaniesPage() {
  const sortedCompanies = [...COMPANIES].sort((a, b) => {
    const rateA = a.incident_count / a.total_projects;
    const rateB = b.incident_count / b.total_projects;
    if (rateA !== rateB) return rateA - rateB;
    return b.total_projects - a.total_projects;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline text-primary">Company Accountability Rankings</h1>
        <p className="text-muted-foreground">Ranking firms based on incident rate and total volume of completed projects.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="w-[80px]">Rank</TableHead>
              <TableHead>Company Name</TableHead>
              <TableHead className="text-center">Total Projects</TableHead>
              <TableHead className="text-center">Incidents</TableHead>
              <TableHead className="text-center">Incident Rate</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedCompanies.map((company, index) => {
              const incidentRate = (company.incident_count / company.total_projects) * 100;
              
              return (
                <TableRow key={company.id} className="group transition-colors hover:bg-muted/10">
                  <TableCell className="font-bold">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-xs",
                      index === 0 ? "bg-yellow-100 text-yellow-700" : 
                      index === 1 ? "bg-slate-200 text-slate-700" :
                      index === 2 ? "bg-orange-100 text-orange-700" : "bg-muted text-muted-foreground"
                    )}>
                      {index + 1}
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-primary" />
                      {company.name}
                    </div>
                  </TableCell>
                  <TableCell className="text-center font-medium">
                    {company.total_projects}
                  </TableCell>
                  <TableCell className="text-center">
                    {company.incident_count > 0 ? (
                      <Badge variant="destructive" className="bg-destructive/10 text-destructive border-none">
                        {company.incident_count} reported
                      </Badge>
                    ) : (
                      <Badge className="bg-[#4CCD38]/10 text-[#4CCD38] border-none">
                        None
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full", incidentRate === 0 ? "bg-[#4CCD38]" : "bg-destructive")}
                          style={{ width: `${Math.max(incidentRate, 5)}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold">{incidentRate.toFixed(1)}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Link href={`/companies/${company.id}`} className="inline-flex items-center gap-1 text-primary hover:underline font-bold text-sm">
                      Profile <ArrowRight className="h-3 w-3" />
                    </Link>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 bg-[#4CCD38]/10 rounded-xl border border-[#4CCD38]/20 flex items-start gap-4">
          <ShieldCheck className="h-8 w-8 text-[#4CCD38] shrink-0" />
          <div>
            <h4 className="font-bold text-sm text-[#4CCD38]">Gold Standard</h4>
            <p className="text-xs text-[#2a7a21] mt-1">Companies with 0% incident rate across their portfolio are highlighted as safe builders.</p>
          </div>
        </div>
        
        <div className="p-4 bg-primary/10 rounded-xl border border-primary/20 flex items-start gap-4">
          <Trophy className="h-8 w-8 text-primary shrink-0" />
          <div>
            <h4 className="font-bold text-sm text-primary">Volume Leaders</h4>
            <p className="text-xs text-primary/70 mt-1">Rankings also account for the total volume of work completed, proving consistent operational scale.</p>
          </div>
        </div>

        <div className="p-4 bg-destructive/10 rounded-xl border border-destructive/20 flex items-start gap-4">
          <AlertCircle className="h-8 w-8 text-destructive shrink-0" />
          <div>
            <h4 className="font-bold text-sm text-destructive">Accountability Notice</h4>
            <p className="text-xs text-destructive/70 mt-1">Incident rates are calculated based on publicly verified data. Past incidents impact current rankings.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
