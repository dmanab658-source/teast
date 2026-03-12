"use client"

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { GeneratorForm } from '@/components/content/GeneratorForm';
import { ResultList } from '@/components/content/ResultList';
import { Sparkles, MousePointer2 } from 'lucide-react';

export default function Home() {
  const [ideas, setIdeas] = useState<string[]>([]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center space-y-4 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Content Generation</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-headline">
            Where Words Take <span className="text-primary">Flight</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Stuck for inspiration? Enter a topic and let our AI weaver craft unique blog ideas, creative snippets, and content concepts tailored just for you.
          </p>
        </div>

        <div className="relative z-10">
          <GeneratorForm onResults={setIdeas} />
          <ResultList ideas={ideas} />
        </div>

        {ideas.length === 0 && (
          <div className="mt-20 text-center animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="inline-block p-4 rounded-2xl bg-white/40 border border-border shadow-sm">
              <MousePointer2 className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground font-medium">
                Try typing "Future of AI in Art" above
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-auto py-12 border-t bg-card/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground font-medium">
            © {new Date().getFullYear()} Word Weaver. Crafted for creative minds.
          </p>
        </div>
      </footer>
    </div>
  );
}