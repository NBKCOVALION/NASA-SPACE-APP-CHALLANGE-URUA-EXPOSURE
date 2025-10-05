import { Wallet, Leaf, Shield, Database, Users, MessageSquare, MapPin, LayoutDashboard, Recycle, Store, Trophy, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Header = ({ activeSection, setActiveSection }: HeaderProps) => {
  const navItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "recycle", icon: Recycle, label: "Submit" },
    { id: "wallet", icon: Wallet, label: "Wallet" },
    { id: "dao", icon: Shield, label: "DAO" },
    { id: "data", icon: Database, label: "Data" },
    { id: "stakeholders", icon: Users, label: "Stakeholders" },
    { id: "marketplace", icon: Store, label: "Marketplace" },
    { id: "leaderboard", icon: Trophy, label: "Leaderboard" },
    { id: "achievements", icon: Award, label: "Achievements" },
    { id: "messaging", icon: MessageSquare, label: "Messaging" },
    { id: "map", icon: MapPin, label: "Map" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-secondary/95 backdrop-blur-md border-b border-primary/20 shadow-elevated">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-green">
              <Leaf className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-primary-foreground">URUA</h1>
              <p className="text-xs text-muted-foreground">Web3 Waste Intelligence</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {navItems.slice(0, 6).map((item) => (
              <Button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                variant={activeSection === item.id ? "default" : "ghost"}
                size="sm"
                className={activeSection === item.id ? "gradient-primary shadow-green" : "text-primary-foreground hover:bg-primary/20"}
              >
                <item.icon className="w-4 h-4 mr-2" />
                {item.label}
              </Button>
            ))}
          </nav>

          {/* Wallet Connection */}
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="bg-accent/20 text-accent-foreground border-accent">
              <Wallet className="w-3 h-3 mr-1" />
              1000 ICBRC
            </Badge>
            <Button size="sm" className="gradient-gold shadow-gold">
              Connect Wallet
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex overflow-x-auto gap-2 pb-4 -mx-4 px-4 scrollbar-hide">
          {navItems.map((item) => (
            <Button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              variant={activeSection === item.id ? "default" : "outline"}
              size="sm"
              className={`flex-shrink-0 ${activeSection === item.id ? "gradient-primary shadow-green" : ""}`}
            >
              <item.icon className="w-4 h-4 mr-1" />
              <span className="text-xs">{item.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
