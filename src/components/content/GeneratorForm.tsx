"use client"

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Wand2, Lightbulb } from 'lucide-react';
import { generateShortTextContent } from '@/ai/flows/generate-short-text-content';
import { useToast } from '@/hooks/use-toast';

interface GeneratorFormProps {
  onResults: (ideas: string[]) => void;
}

export function GeneratorForm({ onResults }: GeneratorFormProps) {
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      toast({
        title: "Topic required",
        description: "Please enter a topic to generate ideas.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await generateShortTextContent({ topic, keywords });
      onResults(result.ideas);
      toast({
        title: "Ideas generated!",
        description: `Successfully wove ${result.ideas.length} ideas together.`,
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Generation failed",
        description: "Something went wrong while weaving your ideas. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-primary/20 shadow-xl shadow-primary/5 bg-card/80 backdrop-blur-md overflow-hidden animate-fade-in-up">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="topic" className="text-foreground/80 font-semibold flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-primary" />
              What's on your mind?
            </Label>
            <Input
              id="topic"
              placeholder="e.g., Sustainable lifestyle, Retro gaming, Space exploration..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="bg-background/50 border-input focus:ring-primary focus:border-primary transition-all duration-300"
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="keywords" className="text-foreground/80 font-semibold flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-accent" />
              Optional keywords
            </Label>
            <Textarea
              id="keywords"
              placeholder="e.g., eco-friendly, minimalist, futuristic..."
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              className="min-h-[80px] bg-background/50 border-input focus:ring-accent focus:border-accent transition-all duration-300"
              disabled={isLoading}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold py-6 text-lg transition-all duration-300 shadow-lg shadow-accent/20 hover:scale-[1.01] active:scale-[0.99]"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Weaving magic...
              </>
            ) : (
              <>
                Generate Creative Ideas
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}