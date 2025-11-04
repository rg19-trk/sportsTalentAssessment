import { Card } from "@/components/ui/card";
import { Activity, TrendingUp, Award, Users } from "lucide-react";
import { PerformanceChart } from "./PerformanceChart";
import { AthleteCard } from "./AthleteCard";
import { LeaderboardCard } from "./LeaderboardCard";

const stats = [
  { icon: Activity, label: "Active Athletes", value: "1,234", change: "+12%", trend: "up" },
  { icon: Award, label: "Tests Completed", value: "8,567", change: "+23%", trend: "up" },
  { icon: TrendingUp, label: "Avg Performance", value: "87.5", change: "+5.2%", trend: "up" },
  { icon: Users, label: "New Sign-ups", value: "89", change: "+34%", trend: "up" },
];

const topAthletes = [
  { name: "Marcus Johnson", sport: "Basketball", score: 95, avatar: "MJ", tests: 45 },
  { name: "Sarah Williams", sport: "Track & Field", score: 93, avatar: "SW", tests: 52 },
  { name: "David Chen", sport: "Soccer", score: 91, avatar: "DC", tests: 38 },
];

export const Dashboard = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">Performance Dashboard</h2>
          <p className="text-muted-foreground text-lg">
            Real-time insights into athlete performance and platform metrics
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 border-border bg-card">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-gradient-card rounded-lg">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-success text-sm font-medium flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl font-bold mb-1 text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Charts and Leaderboard */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <div className="lg:col-span-2">
            <PerformanceChart />
          </div>
          <div>
            <LeaderboardCard />
          </div>
        </div>

        {/* Top Athletes */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-foreground">Top Performers</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topAthletes.map((athlete, index) => (
              <AthleteCard key={index} athlete={athlete} rank={index + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
