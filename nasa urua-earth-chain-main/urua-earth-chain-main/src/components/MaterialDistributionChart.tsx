import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const MaterialDistributionChart = () => {
  const data = [
    { name: "Plastic Bottles", value: 450, color: "hsl(142, 76%, 36%)" },
    { name: "Paper", value: 320, color: "hsl(45, 100%, 51%)" },
    { name: "Glass", value: 280, color: "hsl(0, 0%, 20%)" },
    { name: "Metal/Tin", value: 180, color: "hsl(142, 76%, 50%)" },
    { name: "Cardboard", value: 240, color: "hsl(45, 100%, 65%)" },
    { name: "E-Waste", value: 120, color: "hsl(0, 84%, 60%)" },
    { name: "Organic", value: 200, color: "hsl(142, 76%, 45%)" },
    { name: "Textiles", value: 150, color: "hsl(45, 100%, 55%)" },
    { name: "Batteries", value: 80, color: "hsl(0, 0%, 30%)" },
    { name: "Hazardous", value: 60, color: "hsl(0, 84%, 50%)" },
  ];

  return (
    <Card className="border-accent/20 shadow-gold">
      <CardHeader>
        <CardTitle>Material Distribution</CardTitle>
        <CardDescription>10 recyclable types across the ecosystem</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "hsl(var(--card))", 
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }} 
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default MaterialDistributionChart;
