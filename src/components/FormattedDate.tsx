"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface FormattedDateProps {
  date: string;
  className?: string;
  format?: 'short' | 'long' | 'full';
}

export function FormattedDate({ date, className, format = 'long' }: FormattedDateProps) {
  const [formattedDate, setFormattedDate] = useState<string | null>(null);

  useEffect(() => {
    const options: Intl.DateTimeFormatOptions = 
      format === 'short' 
        ? { day: 'numeric', month: 'short' }
        : format === 'full'
        ? { day: 'numeric', month: 'long', year: 'numeric' }
        : { day: 'numeric', month: 'short', year: 'numeric' };

    setFormattedDate(new Date(date).toLocaleDateString('en-IN', options));
  }, [date, format]);

  if (!formattedDate) {
    return <div className={cn("h-4 w-24 bg-muted animate-pulse rounded", className)} />;
  }

  return (
    <div className={cn("text-[11px] font-black uppercase tracking-tight", className)}>
      {formattedDate}
    </div>
  );
}