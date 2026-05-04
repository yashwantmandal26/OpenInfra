import { Button } from "@/components/ui/button";
import { 
  ShieldCheck, 
  MapPin, 
  Trophy, 
  AlertTriangle, 
  Newspaper, 
  ArrowRight,
  Zap,
  Globe,
  Database,
  Search
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="flex flex-col items-center text-center space-y-8 animate-in fade-in slide-in-from-top-8 duration-1000">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 text-primary dark:text-foreground rounded-full border border-primary/20 text-xs font-black uppercase tracking-widest">
            <ShieldCheck className="h-4 w-4" /> 
            Infrastructure Accountability Portal
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-headline tracking-tighter text-primary dark:text-foreground leading-[0.95] max-w-5xl">
            Audit India's <span className="text-muted-foreground">Steel & Concrete.</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-muted-foreground max-w-3xl leading-relaxed font-medium">
            OpenInfra is a high-transparency platform dedicated to monitoring the performance, financial efficiency, and safety records of public infrastructure projects across the Indian subcontinent.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-6">
            <Button asChild size="lg" className="h-16 px-10 rounded-2xl bg-primary text-primary-foreground hover:scale-[1.02] active:scale-[0.98] transition-all font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20">
              <Link href="/dashboard">
                Start Audit <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-16 px-10 rounded-2xl border-border bg-card hover:bg-muted font-black text-sm uppercase tracking-widest">
              <Link href="/bridges">
                Browse Directory
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-32 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
          <FeatureCard 
            icon={<Database className="h-7 w-7 text-primary" />}
            title="Infra Directory"
            description="Detailed records for 32+ icons like Atal Setu, Chenab Bridge, and Bandra-Worli Sea Link."
          />
          <FeatureCard 
            icon={<Trophy className="h-7 w-7 text-secondary" />}
            title="Accountability Rankings"
            description="Ranks major contractors (L&T, Afcons, HCC) based on project volume vs. documented incidents."
          />
          <FeatureCard 
            icon={<AlertTriangle className="h-7 w-7 text-destructive" />}
            title="Incident Watch"
            description="Verified database of structural failures and maintenance alerts backed by official news sources."
          />
          <FeatureCard 
            icon={<Globe className="h-7 w-7 text-primary" />}
            title="Visual Verification"
            description="Direct GPS-linked satellite and traffic audits via Google Maps for every monitored asset."
          />
        </div>

        <div className="mt-32 p-10 md:p-20 bg-primary rounded-[4rem] text-primary-foreground shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 transition-transform group-hover:scale-110 duration-700" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center">
                <Zap className="h-8 w-8 text-primary-foreground" />
              </div>
              <h2 className="text-4xl md:text-5xl font-black font-headline tracking-tighter leading-tight">
                Beyond Press Releases. <br />Grounded Reality.
              </h2>
              <p className="text-primary-foreground/70 text-lg font-medium leading-relaxed">
                OpenInfra moves past government narrative to provide citizens, auditors, and journalists with a single source of truth regarding public asset execution.
              </p>
              <div className="flex items-center gap-6 pt-4">
                <div className="space-y-1">
                  <div className="text-3xl font-black">32+</div>
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Monitored Assets</div>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div className="space-y-1">
                  <div className="text-3xl font-black">12+</div>
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Verified Builders</div>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div className="space-y-1">
                  <div className="text-3xl font-black">100%</div>
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Audit Transparency</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] backdrop-blur-lg">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                      <Search className="h-5 w-5" />
                    </div>
                    <div className="text-sm font-black uppercase tracking-widest">Ground Reality Toggle</div>
                  </div>
                  <p className="text-sm leading-relaxed font-bold opacity-80 italic">
                    "Every project record allows an instant jump to live Google Maps views, letting you verify traffic flow and structural integrity through community review and satellite imagery."
                  </p>
                  <Button asChild variant="secondary" className="w-full h-14 rounded-2xl font-black uppercase tracking-widest text-xs">
                    <Link href="/dashboard">Launch Dashboard</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-border mt-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <ShieldCheck className="text-primary-foreground h-5 w-5" />
            </div>
            <span className="text-xl font-black font-headline tracking-tighter text-primary dark:text-foreground">
              OpenInfra
            </span>
          </div>
          <p className="text-xs font-black text-muted-foreground uppercase tracking-[0.2em]">
            Infrastructure Integrity & Digital Democracy
          </p>
          <div className="text-[10px] font-bold text-muted-foreground/40">
            © 2024 OpenInfra Portal. Verifiable Public Records.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="border-none shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group bg-card rounded-[2.5rem] overflow-hidden">
      <CardContent className="p-8 space-y-4">
        <div className="h-14 w-14 rounded-2xl bg-muted/50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
          {icon}
        </div>
        <h3 className="text-xl font-black tracking-tight text-primary dark:text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground font-bold leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}
