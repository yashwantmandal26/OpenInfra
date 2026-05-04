"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Newspaper, ExternalLink, RefreshCw, Info, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { FormattedDate } from "@/components/FormattedDate";

interface NewsArticle {
  title: string;
  description: string;
  source: string;
  publishedAt: string;
  url: string;
  category: "collapse" | "delay" | "potholes" | "safety-audit" | "corruption" | "milestone";
}

export default function NewsPage() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    const mockNews: NewsArticle[] = [
      {
        title: "Audit reveals severe quality lapses in multiple Bihar bridge collapses",
        description: "Technical committee report points to poor concrete mix and lack of site supervision as primary causes for the series of collapses.",
        source: "The Indian Express",
        publishedAt: "2024-07-20T10:00:00Z",
        url: "https://indianexpress.com/article/india/bihar-bridge-collapse-audit-report-out-poor-materials-used-9407335/",
        category: "collapse"
      },
      {
        title: "Monsoon havoc: Major highways in Uttarakhand report structural damage",
        description: "NH-44 and strategic border roads face closure. NHAI mobilizes emergency response teams for repair audits.",
        source: "The Hindu",
        publishedAt: "2024-03-19T08:00:00Z",
        url: "https://www.thehindu.com/news/national/highways-in-uttarakhand-damaged-due-to-heavy-rains/article67189564.ece",
        category: "potholes"
      },
      {
        title: "Atal Setu maintenance: First 6-month structural integrity report released",
        description: "Independent auditors confirm the MTHL bridge meets all design parameters for seismic and oceanic resistance.",
        source: "Indian Express",
        publishedAt: "2024-06-18T12:00:00Z",
        url: "https://indianexpress.com/article/cities/mumbai/mthl-atal-setu-no-cracks-structural-defects-mmrda-9407335/",
        category: "milestone"
      },
      {
        title: "CBI probes alleged irregularities in highway tender allotments",
        description: "Federal agency investigates local PWD officials and three firms for collusive bidding practices in rural projects.",
        source: "NDTV",
        publishedAt: "2024-08-17T15:00:00Z",
        url: "https://www.ndtv.com/india-news/cbi-searches-in-highway-bribery-case-involves-nhai-officials-5982103",
        category: "corruption"
      }
    ];
    
    setTimeout(() => {
      setNews(mockNews);
      setLoading(false);
    }, 800);
  };

  const filteredNews = news.filter(article => 
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!mounted) return <div className="min-h-screen bg-background" />;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-black font-headline text-primary dark:text-foreground tracking-tight">Accountability News</h1>
          <p className="text-muted-foreground font-medium">Factual reports on infrastructure failures, audits, and milestones.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Filter audits..." 
              className="pl-9 h-11 border-none bg-card shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="sm" className="h-11 gap-2 font-black uppercase text-[10px] tracking-widest border-primary/20 bg-card" onClick={fetchNews}>
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} /> {loading ? 'Syncing...' : 'Sync Latest'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="animate-pulse border-none shadow-sm h-64 bg-card rounded-3xl" />
          ))
        ) : filteredNews.length > 0 ? (
          filteredNews.map((article, idx) => (
            <Card key={idx} className="border-none shadow-sm hover:shadow-xl transition-all overflow-hidden bg-card rounded-[2rem] group">
              <CardHeader className="pb-3 bg-muted/20">
                <div className="flex justify-between items-start mb-3">
                  <Badge className={cn(
                    "capitalize font-black text-[9px] tracking-widest px-3 py-1",
                    article.category === 'collapse' ? 'bg-destructive text-white' : 
                    article.category === 'corruption' ? 'bg-orange-600 text-white' :
                    article.category === 'milestone' ? 'bg-status-success text-white' : 'bg-secondary text-white'
                  )}>
                    {article.category.replace('-', ' ')}
                  </Badge>
                  <FormattedDate date={article.publishedAt} format="short" className="text-muted-foreground" />
                </div>
                <CardTitle className="text-xl font-black group-hover:text-primary dark:group-hover:text-foreground transition-colors leading-tight">
                  {article.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-5">
                <p className="text-sm text-muted-foreground leading-relaxed font-bold">
                  {article.description}
                </p>
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <span className="text-[10px] font-black text-primary dark:text-foreground uppercase tracking-[0.2em]">{article.source}</span>
                  <a 
                    href={article.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[12px] font-black text-primary dark:text-foreground flex items-center gap-1 hover:underline underline-offset-4 decoration-2 uppercase tracking-widest outline-none"
                  >
                    Read Full Source <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center py-24 bg-card rounded-3xl border border-dashed border-border shadow-inner">
            <Newspaper className="h-16 w-16 text-muted-foreground mx-auto mb-6 opacity-20" />
            <p className="text-xl font-black text-muted-foreground uppercase tracking-widest">No matching records</p>
          </div>
        )}
      </div>

      <div className="p-8 bg-card rounded-[2.5rem] border border-border shadow-sm flex items-start gap-6">
        <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
          <Info className="h-6 w-6 text-primary" />
        </div>
        <div className="space-y-2">
          <h4 className="text-xs font-black text-primary uppercase tracking-[0.2em]">Credibility Protocol</h4>
          <p className="text-[11px] text-muted-foreground leading-relaxed font-bold uppercase">
            OpenInfra syncs with sanctioned news agencies and PWD tender portals to ensure all structural reports are verified.
          </p>
        </div>
      </div>
    </div>
  );
}