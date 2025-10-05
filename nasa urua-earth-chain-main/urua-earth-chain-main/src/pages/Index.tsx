import { useState } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Dashboard from "@/components/Dashboard";
import RecycleSubmit from "@/components/RecycleSubmit";
import WalletRewards from "@/components/WalletRewards";
import CommunityDAO from "@/components/CommunityDAO";
import DataSources from "@/components/DataSources";
import StakeholderHub from "@/components/StakeholderHub";
import MessagingCenter from "@/components/MessagingCenter";
import LocationMap from "@/components/LocationMap";
import { Marketplace } from "@/components/Marketplace";
import { Leaderboard } from "@/components/Leaderboard";
import { Achievements } from "@/components/Achievements";

const Index = () => {
  const [activeSection, setActiveSection] = useState("dashboard");

  const renderSection = () => {
    switch (activeSection) {
      case "dashboard":
        return <Dashboard />;
      case "recycle":
        return <RecycleSubmit />;
      case "wallet":
        return <WalletRewards />;
      case "dao":
        return <CommunityDAO />;
      case "data":
        return <DataSources />;
      case "stakeholders":
        return <StakeholderHub />;
      case "marketplace":
        return <Marketplace />;
      case "leaderboard":
        return <Leaderboard />;
      case "achievements":
        return <Achievements />;
      case "messaging":
        return <MessagingCenter />;
      case "map":
        return <LocationMap />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <motion.main
        key={activeSection}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="container mx-auto px-4 py-8"
      >
        {renderSection()}
      </motion.main>
    </div>
  );
};

export default Index;
