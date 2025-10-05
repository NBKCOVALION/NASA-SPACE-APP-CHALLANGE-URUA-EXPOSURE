import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wallet, TrendingUp, ArrowUpRight, ArrowDownLeft, Lock, ExternalLink } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const WalletRewards = () => {
  const transactions = [
    { type: "earn", amount: "+42 ICBRC", desc: "Plastic recycling verified", time: "2 hours ago" },
    { type: "earn", amount: "+28 ICBRC", desc: "Paper collection reward", time: "5 hours ago" },
    { type: "stake", amount: "-100 ICBRC", desc: "Staked for DAO voting", time: "1 day ago" },
    { type: "earn", amount: "+35 ICBRC", desc: "Glass recycling verified", time: "2 days ago" },
    { type: "claim", amount: "+15 ICBRC", desc: "Staking rewards claimed", time: "3 days ago" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-slide-up">
      {/* Wallet Header */}
      <div className="gradient-gold rounded-2xl p-8 text-accent-foreground shadow-gold">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Wallet & Rewards</h2>
            <p className="opacity-80">Manage your ICBRC tokens and track earnings</p>
          </div>
          <Wallet className="w-16 h-16 opacity-30" />
        </div>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="gradient-primary text-primary-foreground border-0 shadow-green">
          <CardContent className="p-6">
            <p className="text-sm opacity-80 mb-1">Total Balance</p>
            <p className="text-4xl font-bold mb-2">1,847 ICBRC</p>
            <p className="text-sm opacity-70">≈ $2,771.05 USD</p>
          </CardContent>
        </Card>

        <Card className="gradient-dark text-secondary-foreground border-0 shadow-elevated">
          <CardContent className="p-6">
            <p className="text-sm opacity-80 mb-1">Staked</p>
            <p className="text-4xl font-bold mb-2">500 ICBRC</p>
            <div className="flex items-center gap-2 text-sm">
              <Lock className="w-4 h-4" />
              <span className="opacity-70">Locked for 30 days</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 shadow-elevated">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-1">Claimable</p>
            <p className="text-4xl font-bold text-primary mb-2">47 ICBRC</p>
            <Button size="sm" className="w-full gradient-primary shadow-green">
              Claim Rewards
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Web3 Wallet Integration Placeholder */}
      <Card className="p-4 border-purple-500/50 bg-purple-500/10 mb-6">
        <div className="flex items-start gap-3">
          <Wallet className="h-5 w-5 text-purple-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-purple-600 mb-1">Web3 Wallet Integration Placeholder</h3>
            <p className="text-sm text-muted-foreground mb-2">
              MetaMask and Stripe crypto wallet connections ready for implementation.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="text-xs">MetaMask SDK → Ready</Badge>
              <Badge variant="outline" className="text-xs">Stripe Crypto Onramp → Ready</Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Wallet Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Connect Wallets */}
        <Card className="border-primary/20 shadow-elevated">
          <CardHeader>
            <CardTitle>Connected Wallets</CardTitle>
            <CardDescription>Connect MetaMask or Stripe to manage your tokens</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-between h-14">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-medium">MetaMask</p>
                  <p className="text-xs text-muted-foreground">Web3 Wallet - Placeholder</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4" />
            </Button>

            <Button variant="outline" className="w-full justify-between h-14">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-accent" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Stripe Wallet</p>
                  <p className="text-xs text-muted-foreground">Fiat Gateway - Placeholder</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4" />
            </Button>
          </CardContent>
        </Card>

        {/* Staking Progress */}
        <Card className="border-accent/20 shadow-gold">
          <CardHeader>
            <CardTitle>Staking Progress</CardTitle>
            <CardDescription>Earn passive rewards through token staking</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Current APY</span>
                <span className="font-bold text-primary">12.5%</span>
              </div>
              <Progress value={65} className="h-3" />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>20 days remaining</span>
                <span>65% complete</span>
              </div>
            </div>

            <div className="p-4 bg-primary/10 rounded-xl">
              <p className="text-sm text-muted-foreground mb-1">Estimated Earnings</p>
              <p className="text-2xl font-bold text-primary">62.5 ICBRC</p>
              <p className="text-xs text-muted-foreground">≈ $93.75 USD</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction History */}
      <Card className="border-primary/20 shadow-elevated">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Transaction History
          </CardTitle>
          <CardDescription>All your recycling rewards and token activity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {transactions.map((tx, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-xl border hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${
                    tx.type === "earn" ? "bg-primary/20" : 
                    tx.type === "stake" ? "bg-accent/20" : 
                    "bg-muted"
                  }`}>
                    {tx.type === "earn" ? (
                      <ArrowUpRight className="w-5 h-5 text-primary" />
                    ) : tx.type === "stake" ? (
                      <Lock className="w-5 h-5 text-accent" />
                    ) : (
                      <ArrowDownLeft className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{tx.desc}</p>
                    <p className="text-sm text-muted-foreground">{tx.time}</p>
                  </div>
                </div>
                <Badge variant={tx.type === "earn" ? "default" : "outline"} className="text-lg px-3 py-1">
                  {tx.amount}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WalletRewards;
