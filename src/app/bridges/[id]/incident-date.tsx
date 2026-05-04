"use client";

import { useEffect, useState } from "react";

export function IncidentDate({ date }: { date: string }) {
  const [formattedDate, setFormattedDate] = useState<string | null>(null);

  useEffect(() => {
    setFormattedDate(
      new Date(date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    );
  }, [date]);

  if (!formattedDate) {
    return <div className="h-4 w-24 bg-muted animate-pulse rounded" />;
  }

  return (
    <div className="text-[11px] text-muted-foreground font-black">
      {formattedDate}
    </div>
  );
}
