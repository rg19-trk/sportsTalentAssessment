import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy } from "lucide-react";

interface AthleteCardProps {
  athlete: {
    name: string;
    sport: string;
    score: number;
    avatar: string;
    tests: number;
  };
  rank: number;
}

export const AthleteCard = ({ athlete, rank }: AthleteCardProps) => {
  const getRankColor = (rank: number) => {
    if (rank === 1) return "text-accent";
    if (rank === 2) return "text-muted-foreground";
    if (rank === 3) return "text-primary";
    return "text-muted-foreground";
  };

  return (
    <Card className="p-6 hover:shadow-glow transition-all duration-300 bg-card border-border group cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-card flex items-center justify-center text-lg font-bold text-primary border-2 border-primary/20">
            {athlete.avatar}
          </div>
          <div>
            <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {athlete.name}
            </h4>
            <p className="text-sm text-muted-foreground">{athlete.sport}</p>
          </div>
        </div>
        <Trophy className={`w-6 h-6 ${getRankColor(rank)}`} />
      </div>
      
      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Performance Score</span>
            <span className="text-sm font-bold text-foreground">{athlete.score}/100</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-hero transition-all duration-500 group-hover:scale-x-105"
              style={{ width: `${athlete.score}%` }}
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-sm text-muted-foreground">Tests Completed</span>
          <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
            {athlete.tests}
          </Badge>
        </div>
      </div>
    </Card>
  );
};
