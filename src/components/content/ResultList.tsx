import { IdeaCard } from './IdeaCard';
import { Pen } from 'lucide-react';

interface ResultListProps {
  ideas: string[];
}

export function ResultList({ ideas }: ResultListProps) {
  if (ideas.length === 0) return null;

  return (
    <div className="space-y-6 py-12">
      <div className="flex items-center gap-3 px-2">
        <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
          <Pen className="w-4 h-4 text-accent" />
        </div>
        <h2 className="text-xl font-bold font-headline text-foreground">
          Your Woven Ideas
        </h2>
      </div>
      <div className="grid gap-4">
        {ideas.map((idea, index) => (
          <IdeaCard key={index} content={idea} index={index} />
        ))}
      </div>
    </div>
  );
}