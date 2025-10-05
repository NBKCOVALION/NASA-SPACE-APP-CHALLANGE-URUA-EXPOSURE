import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Shield, ThumbsUp, ThumbsDown, MessageSquare, Users, TrendingUp } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const CommunityDAO = () => {
  const proposals = [
    {
      id: 1,
      title: "Increase Rewards for E-Waste Recycling",
      description: "Proposal to increase ICBRC rewards for electronic waste by 30% to incentivize proper disposal",
      votesFor: 847,
      votesAgainst: 123,
      status: "active",
      timeLeft: "3 days"
    },
    {
      id: 2,
      title: "Partner with Municipal Waste Centers",
      description: "Establish official partnerships with 50 municipal waste management facilities",
      votesFor: 1240,
      votesAgainst: 89,
      status: "active",
      timeLeft: "5 days"
    },
    {
      id: 3,
      title: "Launch Community Recycling Challenges",
      description: "Monthly community competitions with bonus ICBRC rewards for top performers",
      votesFor: 2100,
      votesAgainst: 450,
      status: "passing",
      timeLeft: "1 day"
    }
  ];

  const getVotePercentage = (votesFor: number, votesAgainst: number) => {
    const total = votesFor + votesAgainst;
    return (votesFor / total) * 100;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-slide-up">
      {/* DAO Header */}
      <div className="gradient-dark rounded-2xl p-8 text-secondary-foreground shadow-elevated">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-primary/20 rounded-xl">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">Community DAO</h2>
            <p className="opacity-80">Decentralized governance for the URUA ecosystem</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-background/10 rounded-xl p-4">
            <p className="text-sm opacity-80 mb-1">Total Members</p>
            <p className="text-2xl font-bold">12,847</p>
          </div>
          <div className="bg-background/10 rounded-xl p-4">
            <p className="text-sm opacity-80 mb-1">Active Proposals</p>
            <p className="text-2xl font-bold">3</p>
          </div>
          <div className="bg-background/10 rounded-xl p-4">
            <p className="text-sm opacity-80 mb-1">Your Voting Power</p>
            <p className="text-2xl font-bold">500 ICBRC</p>
          </div>
        </div>
      </div>

      {/* Active Proposals */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-primary" />
          Active Proposals
        </h3>
        
        {proposals.map((proposal) => (
          <Card key={proposal.id} className="border-primary/20 shadow-elevated hover:shadow-green transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <CardTitle className="text-xl">{proposal.title}</CardTitle>
                    <Badge variant={proposal.status === "passing" ? "default" : "outline"}>
                      {proposal.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-base">{proposal.description}</CardDescription>
                </div>
                <Badge variant="outline" className="ml-4">
                  {proposal.timeLeft} left
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Vote Progress */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    For: {proposal.votesFor} | Against: {proposal.votesAgainst}
                  </span>
                  <span className="font-bold text-primary">
                    {getVotePercentage(proposal.votesFor, proposal.votesAgainst).toFixed(1)}% Approval
                  </span>
                </div>
                <Progress value={getVotePercentage(proposal.votesFor, proposal.votesAgainst)} className="h-3" />
              </div>

              {/* Voting Buttons */}
              <div className="flex gap-3">
                <Button className="flex-1 gradient-primary shadow-green">
                  <ThumbsUp className="w-4 h-4 mr-2" />
                  Vote For
                </Button>
                <Button variant="outline" className="flex-1">
                  <ThumbsDown className="w-4 h-4 mr-2" />
                  Vote Against
                </Button>
                <Button variant="outline" size="icon">
                  <MessageSquare className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Discussion Forum */}
      <Card className="border-primary/20 shadow-elevated">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            Community Discussion
          </CardTitle>
          <CardDescription>Share ideas and participate in governance discussions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea 
            placeholder="Share your thoughts on improving the URUA ecosystem..." 
            className="min-h-[100px]"
          />
          <Button className="gradient-primary shadow-green">
            Post Discussion
          </Button>

          {/* Recent Discussions */}
          <div className="space-y-3 mt-6">
            <h4 className="font-semibold text-sm text-muted-foreground">Recent Discussions</h4>
            {[
              { user: "GreenWarrior", message: "Love the e-waste proposal! This will make a huge impact.", time: "5 min ago", replies: 12 },
              { user: "EcoChampion", message: "Municipal partnerships are key to scaling our impact globally.", time: "1 hour ago", replies: 8 },
              { user: "RecycleKing", message: "Community challenges would boost engagement significantly!", time: "3 hours ago", replies: 24 }
            ].map((discussion, index) => (
              <div key={index} className="p-4 rounded-xl border hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full gradient-primary" />
                    <div>
                      <p className="font-medium text-sm">{discussion.user}</p>
                      <p className="text-xs text-muted-foreground">{discussion.time}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    <MessageSquare className="w-3 h-3 mr-1" />
                    {discussion.replies}
                  </Badge>
                </div>
                <p className="text-sm">{discussion.message}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunityDAO;
