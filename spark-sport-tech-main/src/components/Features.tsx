import { Card } from "@/components/ui/card";
import { Brain, Wifi, Shield, Zap, Target, Trophy } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description: "On-device ML for pose detection, counting, and distance metrics with 98% accuracy",
  },
  {
    icon: Wifi,
    title: "Offline First",
    description: "Full functionality without internet. Perfect for rural areas and low-bandwidth environments",
  },
  {
    icon: Shield,
    title: "Cheat Detection",
    description: "Tamper-evident proofs and AI fraud detection ensure authentic performance data",
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    description: "Real-time analysis and immediate performance insights to improve training",
  },
  {
    icon: Target,
    title: "Standardized Benchmarks",
    description: "Compare against global standards and track progress over time",
  },
  {
    icon: Trophy,
    title: "Gamified Experience",
    description: "Earn badges, climb leaderboards, and unlock achievements as you improve",
  },
];

export const Features = () => {
  return (
    <section className="py-20 px-4">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Powerful Features for
            <span className="block bg-gradient-hero bg-clip-text text-transparent">
              Every Athlete
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional-grade assessment tools accessible to everyone, from grassroots to elite
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-glow transition-all duration-300 border-border bg-card group cursor-pointer"
            >
              <div className="w-12 h-12 bg-gradient-card rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
