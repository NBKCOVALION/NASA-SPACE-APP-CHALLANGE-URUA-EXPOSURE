import { TrendingUp, Coins, Trophy, Clock, Leaf, Recycle, Database, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import RecyclingTrendChart from "@/components/RecyclingTrendChart";
import MaterialDistributionChart from "@/components/MaterialDistributionChart";
import ImpactMetrics from "@/components/ImpactMetrics";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Recycled",
      value: "2,847 kg",
      change: "+12.5%",
      icon: Recycle,
      gradient: "gradient-primary",
      shadow: "shadow-green"
    },
    {
      title: "ICBRC Earned",
      value: "5,694",
      change: "+24.3%",
      icon: Coins,
      gradient: "gradient-gold",
      shadow: "shadow-gold"
    },
    {
      title: "Global Rank",
      value: "#847",
      change: "↑ 23",
      icon: Trophy,
      gradient: "gradient-dark",
      shadow: "shadow-elevated"
    },
    {
      title: "Pending Verifications",
      value: "3",
      change: "Processing",
      icon: Clock,
      gradient: "gradient-primary",
      shadow: "shadow-green"
    }
  ];

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl gradient-hero p-8 text-primary-foreground shadow-elevated">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-8 h-8 animate-float" />
            <h2 className="text-4xl font-bold">Global Impact Dashboard</h2>
          </div>
          <p className="text-lg opacity-90 max-w-2xl">
            Transform waste management into a cyber-physical data ecosystem. Track real-time recycling metrics, 
            earn blockchain rewards, and contribute to healthier cities through community intelligence.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-foreground/10 rounded-full blur-3xl" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className={`${stat.gradient} border-0 ${stat.shadow} hover:scale-105 transition-transform`}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm opacity-80 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold mb-1">{stat.value}</p>
                  <p className="text-xs opacity-70">{stat.change}</p>
                </div>
                <div className="p-3 bg-white/20 rounded-xl">
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecyclingTrendChart />
        <MaterialDistributionChart />
      </div>

      {/* Impact Metrics */}
      <ImpactMetrics />

      {/* Garbology Intelligence */}
      <Card className="border-primary/20 shadow-green">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5 text-primary" />
            Garbology Intelligence Loop
          </CardTitle>
          <CardDescription>
            Real-time waste management analytics powered by space-based sensing and blockchain
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {["Detection", "Verification", "Incentivization", "Governance", "Analytics"].map((phase, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{phase}</span>
                  <span className="text-xs text-muted-foreground">{85 + index * 2}%</span>
                </div>
                <Progress value={85 + index * 2} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
