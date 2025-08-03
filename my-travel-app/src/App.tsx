// src/App.tsx
import Header from "./components/Header";
import AuthCard from "./components/AuthCard";
import FeatureCircle from "./components/FeatureCircle";
import { Brain, CloudRain, Users, PenTool, Lightbulb } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-accent overflow-hidden relative">
      {/* background blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl" />
        <div className="absolute top-40 right-20 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-white/10 rounded-full blur-xl" />
        <div className="absolute bottom-40 right-10 w-24 h-24 bg-white/15 rounded-full blur-lg" />
      </div>

      <Header />

      <div className="flex items-center justify-center min-h-screen p-4 relative pb-20 pt-16">
        <div className="relative flex items-center justify-center w-full max-w-6xl mt-8">
          {/* Top */}
          <div className="hidden lg:block absolute -top-32">
            <FeatureCircle
              icon={Brain}
              title="AI Planning"
              description="Smart trip recommendations"
              bgColor="bg-purple-500"
              delay="0s"
            />
            <div className="absolute top-full left-1/2 w-0.5 h-20 bg-white/30 transform -translate-x-0.5" />
          </div>

          {/* Left */}
          <div className="hidden lg:block absolute -left-24">
            <FeatureCircle
              icon={CloudRain}
              title="Live Updates"
              description="Real-time adjustments"
              bgColor="bg-blue-500"
              delay="1s"
            />
            <div className="absolute top-1/2 left-full w-12 h-0.5 bg-white/30 transform -translate-y-0.5" />
          </div>

          {/* Right */}
          <div className="hidden lg:block absolute -right-24">
            <FeatureCircle
              icon={Users}
              title="Group Planning"
              description="Collaborate with friends"
              bgColor="bg-green-500"
              delay="2s"
            />
            <div className="absolute top-1/2 right-full w-12 h-0.5 bg-white/30 transform -translate-y-0.5" />
          </div>

          {/* Bottom-Left */}
          <div className="hidden lg:block absolute -bottom-16 -left-16">
            <FeatureCircle
              icon={Lightbulb}
              title="Smart Tips"
              description="AI-powered suggestions"
              bgColor="bg-yellow-500"
              delay="3s"
            />
            <div className="absolute top-0 right-8 w-12 h-0.5 bg-white/30 transform rotate-45 origin-left" />
          </div>

          {/* Bottom-Right */}
          <div className="hidden lg:block absolute -bottom-16 -right-16">
            <FeatureCircle
              icon={PenTool}
              title="Travel Blog"
              description="Share your experiences"
              bgColor="bg-orange-500"
              delay="4s"
            />
            <div className="absolute top-0 left-8 w-12 h-0.5 bg-white/30 transform -rotate-45 origin-right" />
          </div>

          {/* Center */}
          <div className="z-10 relative">
            <AuthCard />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 text-center z-20">
        <p className="text-white/90 text-sm font-medium">
          🌟 Start your journey with AI-powered travel planning
        </p>
      </div>
    </div>
  );
}
