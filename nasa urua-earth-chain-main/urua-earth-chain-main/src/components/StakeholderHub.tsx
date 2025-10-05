import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, Building2, GraduationCap, Users, Truck, DollarSign, Landmark, TrendingUp, Store, FileText, BarChart3, Megaphone } from "lucide-react";

const StakeholderHub = () => {
  const stakeholders = [
    {
      type: "Households",
      icon: Home,
      description: "Individual residents and families participating in recycling",
      count: "8,450",
      contribution: "42%",
      color: "text-primary",
      bgColor: "bg-primary/20",
      metrics: { recycled: "1,247 kg", earned: "2,494 ICBRC" }
    },
    {
      type: "Buy-Back Centers",
      icon: Building2,
      description: "Collection facilities that purchase recyclables",
      count: "127",
      contribution: "28%",
      color: "text-accent",
      bgColor: "bg-accent/20",
      metrics: { processed: "15,842 kg", distributed: "31,684 ICBRC" }
    },
    {
      type: "Schools",
      icon: GraduationCap,
      description: "Educational institutions with recycling programs",
      count: "89",
      contribution: "12%",
      color: "text-blue-500",
      bgColor: "bg-blue-500/20",
      metrics: { students: "24,500", earned: "8,420 ICBRC" }
    },
    {
      type: "Communities",
      icon: Users,
      description: "Community centers and neighborhood groups",
      count: "156",
      contribution: "8%",
      color: "text-purple-500",
      bgColor: "bg-purple-500/20",
      metrics: { members: "12,800", earned: "5,120 ICBRC" }
    },
    {
      type: "Vendors/Service Providers",
      icon: Truck,
      description: "Transportation and logistics partners",
      count: "43",
      contribution: "6%",
      color: "text-orange-500",
      bgColor: "bg-orange-500/20",
      metrics: { routes: "347", served: "2,840 locations" }
    },
    {
      type: "Investors",
      icon: DollarSign,
      description: "Financial stakeholders and token holders",
      count: "1,240",
      contribution: "3%",
      color: "text-green-500",
      bgColor: "bg-green-500/20",
      metrics: { staked: "847K ICBRC", returns: "12.5% APY" }
    },
    {
      type: "Municipalities",
      icon: Landmark,
      description: "Government agencies and waste management authorities",
      count: "24",
      contribution: "1%",
      color: "text-red-500",
      bgColor: "bg-red-500/20",
      metrics: { coverage: "2.4M residents", contracts: "18 active" }
    },
    {
      type: "Informal Waste Pickers",
      icon: Users,
      description: "Integrated waste collectors earning through the platform",
      count: "340+",
      contribution: "5%",
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/20",
      metrics: { collections: "1,245", earnings: "$6,225" }
    },
    {
      type: "Student Accommodations",
      icon: GraduationCap,
      description: "Student housing complexes with recycling initiatives",
      count: "95",
      contribution: "4%",
      color: "text-violet-500",
      bgColor: "bg-violet-500/20",
      metrics: { residents: "8,500", earned: "4,250 ICBRC" }
    },
    {
      type: "B2B Enterprises",
      icon: Building2,
      description: "Business-to-business commercial recycling partners",
      count: "180",
      contribution: "8%",
      color: "text-cyan-500",
      bgColor: "bg-cyan-500/20",
      metrics: { processed: "22,400 kg", contracts: "156 active" }
    },
    {
      type: "Commercial Estates",
      icon: Store,
      description: "Large commercial properties and shopping centers",
      count: "65",
      contribution: "6%",
      color: "text-amber-500",
      bgColor: "bg-amber-500/20",
      metrics: { volume: "18,200 kg/mo", tenants: "840+" }
    }
  ];

  const dataCustomers = [
    {
      type: "Municipalities",
      icon: Landmark,
      description: "Urban planning and policy implementation",
      needs: "Waste mapping, Impact analytics, Coverage data",
      color: "text-red-500",
      bgColor: "bg-red-500/20"
    },
    {
      type: "Policy Makers",
      icon: FileText,
      description: "Data-driven environmental policy development",
      needs: "Trend analysis, Compliance metrics, Impact reports",
      color: "text-blue-500",
      bgColor: "bg-blue-500/20"
    },
    {
      type: "Market Makers",
      icon: TrendingUp,
      description: "Economic analysis and investment decisions",
      needs: "Market trends, ROI data, Growth forecasts",
      color: "text-green-500",
      bgColor: "bg-green-500/20"
    },
    {
      type: "Big Data Analysts",
      icon: BarChart3,
      description: "Raw data streams for advanced analytics",
      needs: "Real-time feeds, Historical data, API access",
      color: "text-purple-500",
      bgColor: "bg-purple-500/20"
    },
    {
      type: "Advertisers",
      icon: Megaphone,
      description: "Consumer behavior and sustainability insights",
      needs: "Demographics, Engagement metrics, Reach data",
      color: "text-orange-500",
      bgColor: "bg-orange-500/20"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-slide-up">
      {/* Header */}
      <div className="gradient-dark rounded-2xl p-8 text-secondary-foreground shadow-elevated">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-primary/20 rounded-xl">
            <Users className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">Stakeholder Hub</h2>
            <p className="opacity-80">
              Complete waste management value chain from households to municipalities
            </p>
          </div>
        </div>
      </div>

      {/* Value Chain Flow */}
      <Card className="border-primary/20 shadow-green gradient-primary text-primary-foreground">
        <CardContent className="p-8">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6" />
            Waste Management Value Chain
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {["Households", "Collection", "Buy-Back Centers", "Processing", "Municipalities", "End Users"].map((step, index) => (
              <div key={index} className="flex items-center">
                <div className="bg-white/20 rounded-xl px-6 py-3">
                  <p className="font-medium">{step}</p>
                </div>
                {index < 5 && (
                  <div className="w-8 h-0.5 bg-white/40 mx-2" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stakeholder Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stakeholders.map((stakeholder, index) => (
          <Card key={index} className="border-primary/20 shadow-elevated hover:shadow-green transition-all hover:scale-105">
            <CardHeader>
              <div className="flex items-start justify-between mb-4">
                <div className={`p-4 rounded-xl ${stakeholder.bgColor}`}>
                  <stakeholder.icon className={`w-8 h-8 ${stakeholder.color}`} />
                </div>
                <Badge variant="outline" className="text-lg px-3 py-1">
                  {stakeholder.contribution}
                </Badge>
              </div>
              <CardTitle className="text-xl">{stakeholder.type}</CardTitle>
              <CardDescription className="text-sm">{stakeholder.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl bg-muted/50">
                <p className="text-sm text-muted-foreground mb-1">Active Participants</p>
                <p className="text-3xl font-bold text-primary">{stakeholder.count}</p>
              </div>

              <div className="space-y-2">
                {Object.entries(stakeholder.metrics).map(([key, value], idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground capitalize">{key}</span>
                    <span className="font-semibold">{value}</span>
                  </div>
                ))}
              </div>

              <Button variant="outline" className="w-full">
                View Dashboard
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Data Customers Section */}
      <Card className="border-accent/20 shadow-gold">
        <CardHeader>
          <CardTitle className="text-2xl">Data Customers & Decision Makers</CardTitle>
          <CardDescription>
            Organizations leveraging URUA data intelligence
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dataCustomers.map((customer, index) => (
              <Card key={index} className="border-primary/20 shadow-elevated hover:scale-105 transition-transform">
                <CardHeader>
                  <div className={`p-4 rounded-xl ${customer.bgColor} w-fit mb-3`}>
                    <customer.icon className={`w-8 h-8 ${customer.color}`} />
                  </div>
                  <CardTitle className="text-lg">{customer.type}</CardTitle>
                  <CardDescription>{customer.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-3 rounded-lg bg-muted/50">
                    <p className="text-xs text-muted-foreground mb-2">Data Needs</p>
                    <p className="text-sm font-medium">{customer.needs}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Collaboration Network */}
      <Card className="border-accent/20 shadow-gold">
        <CardHeader>
          <CardTitle className="text-2xl">Stakeholder Collaboration Network</CardTitle>
          <CardDescription>
            Real-time connections and transactions across the ecosystem
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-6 rounded-xl bg-primary/10">
              <p className="text-4xl font-bold text-primary mb-2">847</p>
              <p className="text-sm text-muted-foreground">Active Connections</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-accent/10">
              <p className="text-4xl font-bold text-accent mb-2">24.5K</p>
              <p className="text-sm text-muted-foreground">Daily Transactions</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-blue-500/10">
              <p className="text-4xl font-bold text-blue-500 mb-2">98.7%</p>
              <p className="text-sm text-muted-foreground">Verification Rate</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-purple-500/10">
              <p className="text-4xl font-bold text-purple-500 mb-2">$2.4M</p>
              <p className="text-sm text-muted-foreground">Value Exchanged</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StakeholderHub;
