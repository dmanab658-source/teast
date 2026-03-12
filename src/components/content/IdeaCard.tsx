"use client"

import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Copy, TextQuote } from 'lucide-react';
import { cn } from "@/lib/utils";

interface IdeaCardProps {
  content: string;
  index: number;
}

export function IdeaCard({ content, index }: IdeaCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <Card 
      className="group relative border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <CardContent className="p-6 flex items-start gap-4">
        <div className="shrink-0 mt-1">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <TextQuote className="w-5 h-5 text-primary" />
          </div>
        </div>
        <div className="flex-1 space-y-3">
          <p className="text-foreground leading-relaxed font-medium">
            {content}
          </p>
          <div className="flex justify-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              className={cn(
                "opacity-0 group-hover:opacity-100 transition-all duration-300",
                copied ? "text-accent" : "text-muted-foreground hover:text-primary hover:bg-primary/5"
              )}
            >
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Copy idea
                </>
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}