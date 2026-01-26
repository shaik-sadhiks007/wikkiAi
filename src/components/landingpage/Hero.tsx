import { useState } from "react";
import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
import { Play, Target, Calendar, Zap } from "lucide-react";
import appImages from "@/constants/appImages";
import WaitlistModal from "./WaitlistModal";
import visionVideo from "@/assets/videos/vision.mp4";

export default function Hero() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  return (
    <section className="bg-gradient-to-br from-gray-50 to-white pb-10 pt-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Launch Badge */}
        {/* <div className="flex justify-start mb-8">
          <Badge className="bg-blue-600 text-white px-4 py-2 text-sm font-medium rounded-full">
            🚀 Launching in India
          </Badge>
        </div> */}

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                The Future of{" "}
                <span className="text-blue-600">Tech Education</span>
                {" "}in India
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                We're building India's most comprehensive tech education platform. Premium courses, expert mentorship, and career support designed specifically for Indian students and the Indian job market.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => setIsWaitlistOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg"
              >
                Join Our Waitlist →
              </Button>
              <a href={visionVideo} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="flex items-center space-x  -2 px-8 py-3 text-lg">
                <Play className="w-5 h-5" />
                <span>Watch Our Vision</span>
              </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Target className="w-6 h-6 text-blue-600 mr-2" />
                  <span className="text-3xl font-bold text-gray-900">6+</span>
                </div>
                <p className="text-sm text-gray-600">Premium Courses</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Calendar className="w-6 h-6 text-purple-600 mr-2" />
                  <span className="text-3xl font-bold text-gray-900">Q1</span>
                </div>
                <p className="text-sm text-gray-600">2025 Launch</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Zap className="w-6 h-6 text-orange-600 mr-2" />
                  <span className="text-3xl font-bold text-gray-900">100%</span>
                </div>
                <p className="text-sm text-gray-600">India Focused</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-xl flex flex-col items-end">
              <img
                src={appImages.heroImage}
                alt="Students collaborating on tech projects"
                className="w-full h-100 object-cover rounded-2xl"
              />
              {/* Floating elements (placed near top-right using flex and negative margin) */}
              <div className="bg-white rounded-lg p-2 shadow-lg -mt-10 mr-4">
                <div className="grid grid-cols-3 gap-1">
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded ${i % 3 === 0 ? 'bg-blue-500' : i % 3 === 1 ? 'bg-orange-500' : 'bg-green-500'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
    </section>
  );
}