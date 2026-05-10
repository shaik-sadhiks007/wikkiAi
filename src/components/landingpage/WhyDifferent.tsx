import { Globe, BookOpen, Users, Clock, Globe2, Briefcase, Award, Zap } from "lucide-react";
import { Suspense } from "react";
import TechOrbit3D from "@/components/3d/TechOrbit3D";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const featureCardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function WhyDifferent() {
  const features = [
    {
      icon: <Globe className="w-8 h-8 text-blue-400" />,
      title: "India-First Approach",
      description: "Courses designed specifically for Indian students, job market, and career aspirations.",
      color: "blue",
    },
    {
      icon: <BookOpen className="w-8 h-8 text-purple-400" />,
      title: "Industry-Relevant Curriculum",
      description: "Content crafted with insights from top Indian and global tech companies.",
      color: "purple",
    },
    {
      icon: <Users className="w-8 h-8 text-orange-400" />,
      title: "Expert Mentorship",
      description: "Learn from experienced professionals working at leading tech companies.",
      color: "orange",
    },
    {
      icon: <Clock className="w-8 h-8 text-green-400" />,
      title: "Flexible Learning",
      description: "Study at your own pace with live sessions scheduled for Indian time zones.",
      color: "green",
    },
    {
      icon: <Globe2 className="w-8 h-8 text-red-400" />,
      title: "Bilingual Support",
      description: "Course materials and support available in both Hindi and English.",
      color: "red",
    },
    {
      icon: <Briefcase className="w-8 h-8 text-blue-400" />,
      title: "Career Support",
      description: "Dedicated placement assistance and connections to Indian startups and MNCs.",
      color: "blue",
    },
    {
      icon: <Award className="w-8 h-8 text-pink-400" />,
      title: "Industry Certifications",
      description: "Earn certificates recognized by Indian employers and global tech companies.",
      color: "pink",
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      title: "Hands-on Projects",
      description: "Build real-world projects that solve actual problems in the Indian market.",
      color: "yellow",
    },
  ];

  const colorMap: Record<string, string> = {
    blue: "group-hover:border-blue-500/40 group-hover:bg-blue-500/5",
    purple: "group-hover:border-purple-500/40 group-hover:bg-purple-500/5",
    orange: "group-hover:border-orange-500/40 group-hover:bg-orange-500/5",
    green: "group-hover:border-green-500/40 group-hover:bg-green-500/5",
    red: "group-hover:border-red-500/40 group-hover:bg-red-500/5",
    pink: "group-hover:border-pink-500/40 group-hover:bg-pink-500/5",
    yellow: "group-hover:border-yellow-500/40 group-hover:bg-yellow-500/5",
  };

  return (
    <section id="why-us" className="py-20 bg-gradient-to-b from-slate-950 to-slate-900 relative overflow-hidden">
      {/* Animated background grid */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
        animate={{ backgroundPosition: ["0px 0px", "48px 48px"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating ambient blobs */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 rounded-full bg-blue-600/5 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3], x: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-56 h-56 rounded-full bg-purple-600/5 blur-3xl pointer-events-none"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2], y: [0, -15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div variants={fadeUp}>
            <motion.div
              className="inline-flex items-center gap-2 border border-blue-400/20 text-blue-400/70 text-xs font-mono px-4 py-1.5 rounded-full mb-6 bg-blue-400/5"
              animate={{ borderColor: ["rgba(96,165,250,0.2)", "rgba(96,165,250,0.5)", "rgba(96,165,250,0.2)"] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ✦ Why Choose Us ✦
            </motion.div>
          </motion.div>
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
            variants={fadeUp}
          >
            Why{" "}
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: "200% 200%" }}
            >
              WikkiAI
            </motion.span>{" "}
            Will Be Different
          </motion.h2>
          <motion.p
            className="text-xl text-blue-100/60 max-w-3xl mx-auto"
            variants={fadeUp}
          >
            We're building more than just another online course platform. We're creating a comprehensive ecosystem for Indian tech talent.
          </motion.p>
        </motion.div>

        {/* Interactive 3D Tech Orbit */}
        <motion.div
          className="mb-16 relative"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="w-full h-[420px] md:h-[520px] relative rounded-2xl overflow-hidden border border-blue-500/15 bg-slate-900/50 backdrop-blur-sm shadow-2xl pointer-events-none md:pointer-events-auto">
            {/* Corner labels */}
            <motion.div
              className="absolute top-4 left-4 z-10 text-blue-400/70 text-sm font-mono"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {'<'} Tech Ecosystem {'>'}
            </motion.div>
            <motion.div
              className="absolute bottom-4 right-4 z-10 text-blue-400/40 text-xs font-mono"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            >
              Interactive — move your mouse
            </motion.div>

            {/* Scan line animation */}
            <motion.div
              className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent z-10 pointer-events-none"
              animate={{ top: ["0%", "100%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
            />

            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center">
                <motion.div
                  className="w-12 h-12 rounded-full border-2 border-blue-500 border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </div>
            }>
              <TechOrbit3D className="w-full h-full" />
            </Suspense>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={featureCardVariants}
              className={`group text-center space-y-4 p-6 rounded-xl border border-white/5 bg-white/2 transition-all duration-300 cursor-default ${colorMap[feature.color]}`}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.25 }}
            >
              <motion.div
                className="flex justify-center"
                whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.4 }}
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3 + index * 0.3, repeat: Infinity, ease: "easeInOut", delay: index * 0.15 }}
                >
                  {feature.icon}
                </motion.div>
              </motion.div>
              <h3 className="text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="text-blue-100/50 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Shimmer underline on hover */}
              <motion.div
                className="h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent mx-auto"
                initial={{ width: 0 }}
                whileHover={{ width: "80%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}