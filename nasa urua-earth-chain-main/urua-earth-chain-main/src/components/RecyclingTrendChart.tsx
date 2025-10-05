import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const RecyclingTrendChart = () => {
  const data = [
    { day: "Mon", kg: 420, icbrc: 840 },
    { day: "Tue", kg: 380, icbrc: 760 },
    { day: "Wed", kg: 520, icbrc: 1040 },
    { day: "Thu", kg: 440, icbrc: 880 },
    { day: "Fri", kg: 610, icbrc: 1220 },
    { day: "Sat", kg: 280, icbrc: 560 },
    { day: "Sun", kg: 197, icbrc: 394 },
  ];

  return (
    <Card className="border-primary/20 shadow-green">
      <CardHeader>
        <CardTitle>Weekly Recycling Trends</CardTitle>
        <CardDescription>Track your daily impact and rewards</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "hsl(var(--card))", 
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }} 
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="kg" 
              stroke="hsl(var(--primary))" 
              strokeWidth={3}
              name="Recycled (kg)"
            />
            <Line 
              type="monotone" 
              dataKey="icbrc" 
              stroke="hsl(var(--accent))" 
              strokeWidth={3}
              name="ICBRC Earned"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default RecyclingTrendChart;
