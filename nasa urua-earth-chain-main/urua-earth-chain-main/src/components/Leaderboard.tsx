import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, TrendingUp, Award, Target } from "lucide-react";

const householdLeaders = [
  { rank: 1, name: "Green Family", location: "District 5", kg: 485, tokens: 2425, streak: 45 },
  { rank: 2, name: "Eco Warriors", location: "District 2", kg: 467, tokens: 2335, streak: 38 },
  { rank: 3, name: "Smith Household", location: "District 8", kg: 423, tokens: 2115, streak: 42 },
  { rank: 4, name: "Clean Living Co", location: "District 1", kg: 398, tokens: 1990, streak: 31 },
  { rank: 5, name: "Zero Waste Home", location: "District 7", kg: 385, tokens: 1925, streak: 29 }
];

const centerLeaders = [
  { rank: 1, name: "Central Recycling Hub", processed: "12,450 kg", verified: 1245, rating: 4.9 },
  { rank: 2, name: "EcoPoint Station", processed: "10,230 kg", verified: 1023, rating: 4.8 },
  { rank: 3, name: "GreenZone Center", processed: "9,870 kg", verified: 987, rating: 4.7 },
  { rank: 4, name: "Urban Recycle", processed: "8,940 kg", verified: 894, rating: 4.8 },
  { rank: 5, name: "Community Waste Hub", processed: "8,120 kg", verified: 812, rating: 4.6 }
];

const communityLeaders = [
  { rank: 1, name: "Greenville Community", members: 340, kg: 8540, impact: 98 },
  { rank: 2, name: "Eco District Alliance", members: 285, kg: 7125, impact: 95 },
  { rank: 3, name: "Sustainable Heights", members: 267, kg: 6675, impact: 92 },
  { rank: 4, name: "Clean City Initiative", members: 245, kg: 6125, impact: 89 },
  { rank: 5, name: "Zero Waste Collective", members: 228, kg: 5700, impact: 87 }
];

const wastePickerLeaders = [
  { rank: 1, name: "Maria Santos", collections: 1245, verified: 98, earnings: 6225 },
  { rank: 2, name: "John Doe", collections: 1120, verified: 96, earnings: 5600 },
  { rank: 3, name: "Ahmed Hassan", collections: 1089, verified: 97, earnings: 5445 },
  { rank: 4, name: "Lin Wei", collections: 967, verified: 95, earnings: 4835 },
  { rank: 5, name: "Carlos Rodriguez", collections: 923, verified: 94, earnings: 4615 }
];

const getRankBadge = (rank: number) => {
  if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />;
  if (rank === 2) return <Award className="h-5 w-5 text-gray-400" />;
  if (rank === 3) return <Award className="h-5 w-5 text-amber-600" />;
  return <span className="text-sm font-semibold text-muted-foreground">#{rank}</span>;
};

export const Leaderboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Ecosystem Leaderboard</h2>
        <p className="text-muted-foreground">Gamified rankings across all stakeholder categories</p>
      </div>

      <Tabs defaultValue="households" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-6">
          <TabsTrigger value="households">Households</TabsTrigger>
          <TabsTrigger value="centers">Buy-Back Centers</TabsTrigger>
          <TabsTrigger value="communities">Communities</TabsTrigger>
          <TabsTrigger value="pickers">Waste Pickers</TabsTrigger>
        </TabsList>

        <TabsContent value="households">
          <Card className="p-6 border-border/50 bg-card/80 backdrop-blur">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">Top Recycling Households</h3>
              <Badge variant="outline">This Month</Badge>
            </div>
            <div className="space-y-4">
              {householdLeaders.map((leader) => (
                <div key={leader.rank} className="p-4 rounded-lg bg-background/50 border border-border/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 flex items-center justify-center">
                        {getRankBadge(leader.rank)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{leader.name}</h4>
                        <p className="text-sm text-muted-foreground">{leader.location}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{leader.kg} kg</p>
                      <p className="text-sm text-muted-foreground">{leader.tokens} ICBRC</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-muted-foreground">{leader.streak} day streak</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="centers">
          <Card className="p-6 border-border/50 bg-card/80 backdrop-blur">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">Top Performing Centers</h3>
              <Badge variant="outline">This Month</Badge>
            </div>
            <div className="space-y-4">
              {centerLeaders.map((leader) => (
                <div key={leader.rank} className="p-4 rounded-lg bg-background/50 border border-border/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 flex items-center justify-center">
                        {getRankBadge(leader.rank)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{leader.name}</h4>
                        <p className="text-sm text-muted-foreground">{leader.verified} verifications</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{leader.processed}</p>
                      <p className="text-sm text-muted-foreground">★ {leader.rating} rating</p>
                    </div>
                  </div>
                  <Progress value={leader.rating * 20} className="h-2" />
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="communities">
          <Card className="p-6 border-border/50 bg-card/80 backdrop-blur">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">Leading Communities</h3>
              <Badge variant="outline">This Month</Badge>
            </div>
            <div className="space-y-4">
              {communityLeaders.map((leader) => (
                <div key={leader.rank} className="p-4 rounded-lg bg-background/50 border border-border/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 flex items-center justify-center">
                        {getRankBadge(leader.rank)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{leader.name}</h4>
                        <p className="text-sm text-muted-foreground">{leader.members} members</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{leader.kg} kg</p>
                      <p className="text-sm text-muted-foreground">Impact Score: {leader.impact}</p>
                    </div>
                  </div>
                  <Progress value={leader.impact} className="h-2" />
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="pickers">
          <Card className="p-6 border-border/50 bg-card/80 backdrop-blur">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">Top Integrated Waste Pickers</h3>
              <Badge variant="outline">This Month</Badge>
            </div>
            <div className="space-y-4">
              {wastePickerLeaders.map((leader) => (
                <div key={leader.rank} className="p-4 rounded-lg bg-background/50 border border-border/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 flex items-center justify-center">
                        {getRankBadge(leader.rank)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{leader.name}</h4>
                        <p className="text-sm text-muted-foreground">{leader.collections} collections</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">${leader.earnings}</p>
                      <p className="text-sm text-muted-foreground">{leader.verified}% verified</p>
                    </div>
                  </div>
                  <Progress value={leader.verified} className="h-2" />
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
