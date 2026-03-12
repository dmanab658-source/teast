import { Sparkles, PenTool } from 'lucide-react';

export function Header() {
  return (
    <header className="py-8 px-4 sm:px-6 lg:px-8 border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-xl shadow-lg shadow-primary/20">
            <PenTool className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground font-headline">
              Word Weaver
            </h1>
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
              Creative AI companion
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-sm text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-full border border-primary/10">
          <Sparkles className="w-4 h-4 text-accent" />
          <span>Powered by GenAI</span>
        </div>
      </div>
    </header>
  );
}