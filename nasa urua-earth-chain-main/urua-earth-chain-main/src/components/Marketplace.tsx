import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Truck, CheckCircle, Package, Handshake, Star, Shield } from "lucide-react";

const serviceProviders = [
  { 
    name: "EcoLogistics Ltd", 
    type: "Logistics", 
    icon: Truck, 
    rating: 4.8, 
    jobs: 1250,
    status: "Verified",
    services: ["Collection", "Transportation", "Route Optimization"]
  },
  { 
    name: "GreenVerify Pro", 
    type: "Verifier", 
    icon: CheckCircle, 
    rating: 4.9, 
    jobs: 3400,
    status: "Certified",
    services: ["Material Verification", "Weight Auditing", "Quality Control"]
  },
  { 
    name: "WasteSort Solutions", 
    type: "Processor", 
    icon: Package, 
    rating: 4.7, 
    jobs: 890,
    status: "Verified",
    services: ["Sorting", "Processing", "Material Recovery"]
  },
  { 
    name: "RecycleHub Partners", 
    type: "Aggregator", 
    icon: Handshake, 
    rating: 4.6, 
    jobs: 2100,
    status: "Partner",
    services: ["Bulk Collection", "B2B Services", "Corporate Partnerships"]
  }
];

const opportunities = [
  {
    title: "Inter-Community Waste Exchange",
    description: "Connect communities with surplus recyclables to those with processing capacity",
    impact: "Economic Growth",
    participants: "45 Communities"
  },
  {
    title: "School-to-Industry Pipeline",
    description: "Educational programs linking students to green jobs and recycling careers",
    impact: "Youth Empowerment",
    participants: "120 Schools"
  },
  {
    title: "B2B Material Marketplace",
    description: "Enterprise-level trading platform for processed recyclable materials",
    impact: "Market Efficiency",
    participants: "180 Businesses"
  },
  {
    title: "Community Solar Credits",
    description: "Convert recycling impact to renewable energy credits for local communities",
    impact: "Environmental Wellbeing",
    participants: "85 Communities"
  }
];

export const Marketplace = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Service Provider Marketplace</h2>
        <p className="text-muted-foreground">Regulated network of verified external partners</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6 border-border/50 bg-card/80 backdrop-blur">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Verified Service Providers</h3>
          <div className="space-y-4">
            {serviceProviders.map((provider, index) => (
              <Card key={index} className="p-4 border-border/30 bg-background/50">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <provider.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{provider.name}</h4>
                      <p className="text-sm text-muted-foreground">{provider.type}</p>
                    </div>
                  </div>
                  <Badge variant={provider.status === "Certified" ? "default" : "secondary"}>
                    <Shield className="h-3 w-3 mr-1" />
                    {provider.status}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    <span className="text-sm font-medium">{provider.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{provider.jobs} jobs completed</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {provider.services.map((service, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {service}
                    </Badge>
                  ))}
                </div>

                <Button size="sm" className="w-full">Request Service</Button>
              </Card>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-6 border-border/50 bg-card/80 backdrop-blur">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Market Conditions & Requirements</h3>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                <h4 className="font-semibold text-sm text-green-600 mb-1">Verification Standards</h4>
                <p className="text-xs text-muted-foreground">All providers must maintain 95%+ accuracy and blockchain-verified transaction history</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <h4 className="font-semibold text-sm text-blue-600 mb-1">Performance Metrics</h4>
                <p className="text-xs text-muted-foreground">Monthly KPI tracking: Response time, Quality score, Community satisfaction, Impact verification</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
                <h4 className="font-semibold text-sm text-purple-600 mb-1">Economic Framework</h4>
                <p className="text-xs text-muted-foreground">Fair pricing, transparent fees, community profit-sharing, and ICBRC token incentives</p>
              </div>
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <h4 className="font-semibold text-sm text-amber-600 mb-1">Partnership Opportunities</h4>
                <p className="text-xs text-muted-foreground">Integration with municipalities, corporate partnerships, technology providers, and NGOs</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-border/50 bg-card/80 backdrop-blur">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Economic Growth Opportunities</h3>
            <div className="space-y-3">
              {opportunities.map((opp, index) => (
                <div key={index} className="p-3 rounded-lg bg-background/50 border border-border/30">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-sm text-foreground">{opp.title}</h4>
                    <Badge variant="secondary" className="text-xs">{opp.impact}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{opp.description}</p>
                  <p className="text-xs text-primary font-medium">{opp.participants}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
