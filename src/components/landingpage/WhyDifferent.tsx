import { Globe, BookOpen, Users, Clock, Globe2, Briefcase, Award, Zap } from "lucide-react";

export default function WhyDifferent() {
  const features = [
    {
      icon: <Globe className="w-8 h-8 text-blue-600" />,
      title: "India-First Approach",
      description: "Courses designed specifically for Indian students, job market, and career aspirations."
    },
    {
      icon: <BookOpen className="w-8 h-8 text-purple-600" />,
      title: "Industry-Relevant Curriculum",
      description: "Content crafted with insights from top Indian and global tech companies."
    },
    {
      icon: <Users className="w-8 h-8 text-orange-600" />,
      title: "Expert Mentorship",
      description: "Learn from experienced professionals working at leading tech companies."
    },
    {
      icon: <Clock className="w-8 h-8 text-green-600" />,
      title: "Flexible Learning",
      description: "Study at your own pace with live sessions scheduled for Indian time zones."
    },
    {
      icon: <Globe2 className="w-8 h-8 text-red-600" />,
      title: "Bilingual Support",
      description: "Course materials and support available in both Hindi and English."
    },
    {
      icon: <Briefcase className="w-8 h-8 text-blue-600" />,
      title: "Career Support",
      description: "Dedicated placement assistance and connections to Indian startups and MNCs."
    },
    {
      icon: <Award className="w-8 h-8 text-pink-600" />,
      title: "Industry Certifications",
      description: "Earn certificates recognized by Indian employers and global tech companies."
    },
    {
      icon: <Zap className="w-8 h-8 text-green-600" />,
      title: "Hands-on Projects",
      description: "Build real-world projects that solve actual problems in the Indian market."
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Why <span className="text-blue-600">WikkiAI</span> Will Be Different
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're building more than just another online course platform. We're creating a comprehensive ecosystem for Indian tech talent.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center space-y-4 p-6 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}