"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Newspaper, ExternalLink, Calendar, AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

// Placeholder for news fetching. 
// In a real app, this would use a key from NewsAPI.org or GNews.io
interface NewsArticle {
  title: string;
  description: string;
  source: string;
  publishedAt: string;
  url: string;
  category: "collapse" | "delay" | "potholes" | "general";
}

export default function NewsPage() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulated fetch - replace with real API call
    const fetchNews = async () => {
      setLoading(true);
      // Mock data representing what you'd get from a real search for 
      // "bridge collapse india" or "road damage highway india"
      const mockNews: NewsArticle[] = [
        {
          title: "Bridge Collapse in Bihar: Span of Under-Construction bridge falls into river",
          description: "An under-construction bridge over the Gandak river collapsed in Siwan district, marking the third such incident in a month.",
          source: "Major News Network",
          publishedAt: new Date().toISOString(),
          url: "#",
          category: "collapse"
        },
        {
          title: "National Highway 44 facing severe deterioration after monsoon",
          description: "Commuters report massive potholes on NH44 near Nagpur, leading to slow traffic movement and safety concerns.",
          source: "State Times",
          publishedAt: new Date(Date.now() - 86400000).toISOString(),
          url: "#",
          category: "potholes"
        },
        {
          title: "Expressway project delayed by 6 months due to land acquisition issues",
          description: "The proposed 4-lane highway between two major cities faces a new deadline of 2026.",
          source: "Infrastructure Weekly",
          publishedAt: new Date(Date.now() - 172800000).toISOString(),
          url: "#",
          category: "delay"
        }
      ];
      
      setTimeout(() => {
        setNews(mockNews);
        setLoading(false);
      }, 1000);
    };

    fetchNews();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold font-headline text-primary">Infrastructure Watchdog News</h1>
          <p className="text-muted-foreground">Real-time alerts on collapses, delays, and poor road conditions across India.</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2" onClick={() => window.location.reload()}>
          <RefreshCw className="h-4 w-4" /> Refresh News
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="animate-pulse border-none shadow-sm">
              <div className="h-48 bg-muted rounded-xl" />
            </Card>
          ))
        ) : (
          news.map((article, idx) => (
            <Card key={idx} className="border-none shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
              <CardHeader className="pb-3 bg-muted/10">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant={article.category === 'collapse' ? 'destructive' : 'secondary'} className="capitalize">
                    {article.category}
                  </Badge>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(article.publishedAt).toLocaleDateString()}
                  </div>
                </div>
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors leading-tight">
                  {article.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {article.description}
                </p>
                <div className="flex items-center justify-between border-t pt-4">
                  <span className="text-xs font-bold text-muted-foreground uppercase">{article.source}</span>
                  <a 
                    href={article.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-primary flex items-center gap-1 hover:underline"
                  >
                    Read Full Story <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10 flex items-start gap-4">
        <AlertCircle className="h-6 w-6 text-primary shrink-0" />
        <div className="space-y-1">
          <h4 className="font-bold text-primary">Crowdsourcing Accuracy</h4>
          <p className="text-sm text-muted-foreground">
            Notice a bridge or road in poor condition that isn't in the news yet? 
            Use our search to find the project and report a local incident to our verification team.
          </p>
        </div>
      </div>
    </div>
  );
}
