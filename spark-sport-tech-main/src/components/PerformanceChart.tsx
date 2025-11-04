import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  { month: "Jan", jumps: 65, reps: 78, speed: 72 },
  { month: "Feb", jumps: 70, reps: 82, speed: 75 },
  { month: "Mar", jumps: 75, reps: 85, speed: 78 },
  { month: "Apr", jumps: 72, reps: 88, speed: 82 },
  { month: "May", jumps: 78, reps: 90, speed: 85 },
  { month: "Jun", jumps: 82, reps: 92, speed: 88 },
];

export const PerformanceChart = () => {
  return (
    <Card className="p-6 bg-card border-border">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2 text-foreground">Performance Trends</h3>
        <p className="text-sm text-muted-foreground">
          Average scores across all test categories over time
        </p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="month" 
            stroke="hsl(var(--muted-foreground))"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))"
            style={{ fontSize: '12px' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="jumps" 
            stroke="hsl(var(--primary))" 
            strokeWidth={3}
            dot={{ fill: 'hsl(var(--primary))', r: 4 }}
            name="Jump Tests"
          />
          <Line 
            type="monotone" 
            dataKey="reps" 
            stroke="hsl(var(--accent))" 
            strokeWidth={3}
            dot={{ fill: 'hsl(var(--accent))', r: 4 }}
            name="Rep Tests"
          />
          <Line 
            type="monotone" 
            dataKey="speed" 
            stroke="hsl(var(--success))" 
            strokeWidth={3}
            dot={{ fill: 'hsl(var(--success))', r: 4 }}
            name="Speed Tests"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};
