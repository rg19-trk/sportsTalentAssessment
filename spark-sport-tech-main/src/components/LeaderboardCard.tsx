import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Medal } from "lucide-react";

const leaderboardData = [
  { rank: 1, name: "Marcus J.", score: 95, badge: "🥇" },
  { rank: 2, name: "Sarah W.", score: 93, badge: "🥈" },
  { rank: 3, name: "David C.", score: 91, badge: "🥉" },
  { rank: 4, name: "Emma R.", score: 89, badge: null },
  { rank: 5, name: "James T.", score: 87, badge: null },
];

export const LeaderboardCard = () => {
  return (
    <Card className="p-6 bg-card border-border h-full">
      <div className="flex items-center gap-2 mb-6">
        <Medal className="w-5 h-5 text-accent" />
        <h3 className="text-xl font-bold text-foreground">Leaderboard</h3>
      </div>
      
      <div className="space-y-3">
        {leaderboardData.map((athlete) => (
          <div 
            key={athlete.rank}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-gradient-card transition-all duration-300 group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 flex items-center justify-center font-bold text-sm">
                {athlete.badge || `#${athlete.rank}`}
              </div>
              <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                {athlete.name}
              </span>
            </div>
            <Badge 
              variant={athlete.rank <= 3 ? "default" : "secondary"}
              className={athlete.rank <= 3 ? "bg-primary text-primary-foreground" : ""}
            >
              {athlete.score}
            </Badge>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-border">
        <button className="w-full text-sm text-primary hover:text-primary/80 font-medium transition-colors">
          View Full Leaderboard →
        </button>
      </div>
    </Card>
  );
};
