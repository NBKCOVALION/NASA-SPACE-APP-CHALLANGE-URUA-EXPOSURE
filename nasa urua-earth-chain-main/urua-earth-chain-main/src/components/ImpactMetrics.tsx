import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Droplets, Trees, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const ImpactMetrics = () => {
  const metrics = [
    { 
      icon: Heart, 
      label: "Healthier Cities", 
      value: "847", 
      unit: "tons CO₂ saved",
      progress: 84,
      color: "text-primary"
    },
    { 
      icon: Droplets, 
      label: "Water Conservation", 
      value: "2.4M", 
      unit: "liters saved",
      progress: 76,
      color: "text-blue-500"
    },
    { 
      icon: Trees, 
      label: "Forest Impact", 
      value: "1,200", 
      unit: "trees equivalent",
      progress: 92,
      color: "text-primary"
    },
    { 
      icon: Zap, 
      label: "Energy Saved", 
      value: "3.8M", 
      unit: "kWh saved",
      progress: 68,
      color: "text-accent"
    },
  ];

  return (
    <Card className="border-primary/20 shadow-elevated">
      <CardHeader>
        <CardTitle className="text-2xl">Environmental Impact Tracking</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <metric.icon className={`w-6 h-6 ${metric.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-2xl font-bold">{metric.value}</p>
                  <p className="text-xs text-muted-foreground">{metric.unit}</p>
                </div>
              </div>
              <Progress value={metric.progress} className="h-2" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ImpactMetrics;
