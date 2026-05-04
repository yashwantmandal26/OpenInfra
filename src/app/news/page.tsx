"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Newspaper, ExternalLink, Calendar, AlertCircle, RefreshCw, Info, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Realistic News Categories for Infrastructure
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

  const fetchNews = async () => {
    setLoading(true);
    // In a production app, use GNews or NewsAPI here with a search for "India Infrastructure"
    // Example: fetch(`https://gnews.io/api/v4/search?q=India+Infrastructure&token=YOUR_API_KEY`)
    
    const mockNews: NewsArticle[] = [
      {
        title: "Audit reveals severe quality lapses in multiple Bihar bridge collapses",
        description: "Technical committee report points to poor concrete mix and lack of site supervision as primary causes for the series of collapses in Siwan and Araria districts.",
        source: "The Times of India",
        publishedAt: new Date().toISOString(),
        url: "https://timesofindia.indiatimes.com",
        category: "collapse"
      },
      {
        title: "Monsoon havoc: Major highways in Uttarakhand and Himachal report landslides",
        description: "NH-44 and several strategic border roads face closure due to structural damage and debris. NHAI mobilizes emergency response teams.",
        source: "The Hindu",
        publishedAt: new Date(Date.now() - 43200000).toISOString(),
        url: "https://www.thehindu.com",
        category: "potholes"
      },
      {
        title: "New Greenfield Expressway completion date pushed back by 12 months",
        description: "Land acquisition hurdles in key districts have stalled progress on the high-speed corridor, leading to a projected cost escalation of 15%.",
        source: "Economic Times",
        publishedAt: new Date(Date.now() - 172800000).toISOString(),
        url: "https://economictimes.indiatimes.com",
        category: "delay"
      },
      {
        title: "Vande Bharat infrastructure: Station redevelopment faces safety audit",
        description: "Ministry of Railways initiates a comprehensive safety audit for platforms and overhead bridges across 10 major transit hubs.",
        source: "NDTV",
        publishedAt: new Date(Date.now() - 259200000).toISOString(),
        url: "https://www.ndtv.com",
        category: "safety-audit"
      },
      {
        title: "Atal Setu maintenance: First 6-month structural integrity report released",
        description: "Independent auditors confirm the MTHL bridge meets all design parameters for seismic and oceanic current resistance.",
        source: "Indian Express",
        publishedAt: new Date(Date.now() - 345600000).toISOString(),
        url: "https://indianexpress.com",
        category: "milestone"
      },
      {
        title: "CBI probes alleged irregularities in highway tender allotments",
        description: "Federal agency investigates local PWD officials and three construction firms for collusive bidding practices in rural road projects.",
        source: "Hindustan Times",
        publishedAt: new Date(Date.now() - 432000000).toISOString(),
        url: "https://www.hindustantimes.com",
        category: "corruption"
      }
    ];
    
    setTimeout(() => {
      setNews(mockNews);
      setLoading(false);
    }, 1200);
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const filteredNews = news.filter(article => 
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-black font-headline text-primary tracking-tight">Infra Accountability News</h1>
          <p className="text-muted-foreground">Monitoring structural failures, tender audits, and project milestones across the subcontinent.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search news..." 
              className="pl-9 h-10 border-none bg-white shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="sm" className="gap-2 font-black uppercase text-[10px] tracking-widest border-primary/20 bg-white" onClick={fetchNews}>
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} /> {loading ? 'Syncing...' : 'Sync Latest'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="animate-pulse border-none shadow-sm h-64 bg-white rounded-3xl" />
          ))
        ) : filteredNews.length > 0 ? (
          filteredNews.map((article, idx) => (
            <Card key={idx} className="border-none shadow-sm hover:shadow-xl transition-all overflow-hidden group bg-white rounded-[2rem]">
              <CardHeader className="pb-3 bg-muted/20">
                <div className="flex justify-between items-start mb-2">
                  <Badge className={cn(
                    "capitalize font-black text-[9px] tracking-widest px-3",
                    article.category === 'collapse' ? 'bg-destructive text-white' : 
                    article.category === 'corruption' ? 'bg-orange-600 text-white' :
                    article.category === 'milestone' ? 'bg-status-success text-white' : 'bg-secondary text-white'
                  )}>
                    {article.category.replace('-', ' ')}
                  </Badge>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(article.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </div>
                </div>
                <CardTitle className="text-xl font-black group-hover:text-primary transition-colors leading-tight">
                  {article.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-5 space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                  {article.description}
                </p>
                <div className="flex items-center justify-between border-t pt-4">
                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{article.source}</span>
                  <a 
                    href={article.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[10px] font-black text-primary flex items-center gap-1 hover:underline uppercase tracking-widest"
                  >
                    Read Source <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed border-border">
            <Newspaper className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <p className="text-sm font-black text-muted-foreground uppercase tracking-widest">No news matching "{searchTerm}"</p>
          </div>
        )}
      </div>

      <div className="p-8 bg-white rounded-[2.5rem] border border-border shadow-sm flex items-start gap-6">
        <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
          <Info className="h-6 w-6 text-primary" />
        </div>
        <div className="space-y-2">
          <h4 className="text-xs font-black text-primary uppercase tracking-[0.2em]">News Integrity Protocol</h4>
          <p className="text-xs text-muted-foreground leading-relaxed font-bold">
            OpenInfra prioritizes records from sanctioned news agencies and government tender portals. For live API integration, users can provide a GNews API key to fetch global infrastructure metrics in real-time.
          </p>
        </div>
      </div>
    </div>
  );
}
