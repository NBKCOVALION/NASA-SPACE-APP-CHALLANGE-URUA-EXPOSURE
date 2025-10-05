import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Award, Target, TrendingUp, Users, Zap, Star } from "lucide-react";

const kpis = [
  { 
    name: "Recycling Volume", 
    current: 12450, 
    target: 15000, 
    unit: "kg", 
    icon: TrendingUp, 
    color: "text-green-600",
    status: "On Track"
  },
  { 
    name: "Verification Rate", 
    current: 96, 
    target: 98, 
    unit: "%", 
    icon: Target, 
    color: "text-blue-600",
    status: "Excellent"
  },
  { 
    name: "Community Participation", 
    current: 1250, 
    target: 2000, 
    unit: "members", 
    icon: Users, 
    color: "text-purple-600",
    status: "Growing"
  },
  { 
    name: "Token Circulation", 
    current: 45600, 
    target: 50000, 
    unit: "ICBRC", 
    icon: Zap, 
    color: "text-amber-600",
    status: "Active"
  }
];

const achievements = [
  {
    title: "Sustainability Pioneer",
    description: "Reached 10,000 kg milestone",
    icon: Award,
    unlocked: true,
    rarity: "Gold",
    date: "Mar 15, 2025"
  },
  {
    title: "Community Champion",
    description: "Onboarded 1,000+ households",
    icon: Users,
    unlocked: true,
    rarity: "Silver",
    date: "Feb 28, 2025"
  },
  {
    title: "Perfect Verifier",
    description: "100% accuracy for 30 days",
    icon: Target,
    unlocked: true,
    rarity: "Platinum",
    date: "Mar 10, 2025"
  },
  {
    title: "Data Excellence",
    description: "Complete all data integrations",
    icon: Star,
    unlocked: false,
    rarity: "Diamond",
    date: "In Progress"
  },
  {
    title: "Ecosystem Builder",
    description: "Partner with 50+ stakeholders",
    icon: Zap,
    unlocked: false,
    rarity: "Gold",
    date: "Locked"
  }
];

const getRarityColor = (rarity: string) => {
  switch (rarity) {
    case "Diamond": return "border-cyan-500 bg-cyan-500/10";
    case "Platinum": return "border-purple-500 bg-purple-500/10";
    case "Gold": return "border-yellow-500 bg-yellow-500/10";
    case "Silver": return "border-gray-400 bg-gray-400/10";
    default: return "border-border bg-background/50";
  }
};

export const Achievements = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">KPIs & Achievements</h2>
        <p className="text-muted-foreground">Track performance metrics and unlock rewards</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <Card key={index} className="p-4 border-border/50 bg-card/80 backdrop-blur">
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-lg ${kpi.color} bg-opacity-10`}>
                <kpi.icon className={`h-5 w-5 ${kpi.color}`} />
              </div>
              <Badge variant="secondary">{kpi.status}</Badge>
            </div>
            <h3 className="font-semibold mb-2 text-foreground">{kpi.name}</h3>
            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-primary">{kpi.current.toLocaleString()}</span>
                <span className="text-sm text-muted-foreground">/ {kpi.target.toLocaleString()} {kpi.unit}</span>
              </div>
              <Progress value={(kpi.current / kpi.target) * 100} className="h-2" />
              <p className="text-xs text-muted-foreground">
                {Math.round((kpi.current / kpi.target) * 100)}% complete
              </p>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6 border-border/50 bg-card/80 backdrop-blur">
        <h3 className="text-lg font-semibold mb-4 text-foreground">Achievement Gallery</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => (
            <Card 
              key={index} 
              className={`p-4 border-2 ${getRarityColor(achievement.rarity)} ${!achievement.unlocked && 'opacity-50'}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-3 rounded-lg ${achievement.unlocked ? 'bg-primary/20' : 'bg-muted/20'}`}>
                  <achievement.icon className={`h-6 w-6 ${achievement.unlocked ? 'text-primary' : 'text-muted-foreground'}`} />
                </div>
                <Badge variant={achievement.unlocked ? "default" : "outline"}>
                  {achievement.rarity}
                </Badge>
              </div>
              <h4 className="font-semibold mb-1 text-foreground">{achievement.title}</h4>
              <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>
              <p className="text-xs text-muted-foreground">
                {achievement.unlocked ? `Unlocked: ${achievement.date}` : achievement.date}
              </p>
            </Card>
          ))}
        </div>
      </Card>

      <Card className="p-6 border-border/50 bg-card/80 backdrop-blur">
        <h3 className="text-lg font-semibold mb-4 text-foreground">Stakeholder-Specific KPIs</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
              <h4 className="font-semibold text-sm text-green-600 mb-2">Households</h4>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>• Monthly kg recycled per household</p>
                <p>• Consecutive participation days</p>
                <p>• Material diversity score</p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <h4 className="font-semibold text-sm text-blue-600 mb-2">Buy-Back Centers</h4>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>• Processing speed & efficiency</p>
                <p>• Verification accuracy rate</p>
                <p>• Customer satisfaction score</p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <h4 className="font-semibold text-sm text-purple-600 mb-2">Communities</h4>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>• Member participation rate</p>
                <p>• Total community impact score</p>
                <p>• DAO voting engagement</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <h4 className="font-semibold text-sm text-amber-600 mb-2">Waste Pickers</h4>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>• Collections completed</p>
                <p>• Material quality score</p>
                <p>• Earnings per collection</p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
              <h4 className="font-semibold text-sm text-indigo-600 mb-2">Service Providers</h4>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>• Job completion rate</p>
                <p>• Quality & compliance score</p>
                <p>• Partner satisfaction index</p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
              <h4 className="font-semibold text-sm text-red-600 mb-2">Municipalities</h4>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>• Citywide waste reduction %</p>
                <p>• Data transparency score</p>
                <p>• Policy implementation rate</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
