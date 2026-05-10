import { Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, FileText } from "lucide-react";
import StatsViz3D from "@/components/3d/StatsViz3D";
import NeuralNetwork3D from "@/components/3d/NeuralNetwork3D";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.55, ease: "easeOut" as const },
  }),
};

// const timelineConnectorVariants = {
//   hidden: { scaleX: 0 },
//   visible: { scaleX: 1, transition: { duration: 1.2, ease: "easeOut" as const, delay: 0.3 } },
// };

export default function Journey() {
  const phases = [
    {
      icon: <CheckCircle2 className="w-5 h-5 text-green-400" />,
      title: "Platform Development",
      description: "Core platform architecture and design completed",
      // date: "Apr 2026",
      status: { text: "completed", className: "bg-green-900/40 text-green-400 border border-green-400/30" },
      glow: "from-green-500/20 to-transparent",
      dotColor: "bg-green-400",
    },
    {
      icon: <FileText className="w-5 h-5 text-orange-400" />,
      title: "Course Content Creation",
      description: "Expert instructors creating comprehensive course materials",
      // date: "Apr 2026",
      // status: { text: "in progress", className: "bg-orange-900/40 text-orange-400 border border-orange-400/30" },
      // glow: "from-orange-500/20 to-transparent",
      // dotColor: "bg-orange-400",
      status: { text: "completed", className: "bg-green-900/40 text-green-400 border border-green-400/30" },
      glow: "from-green-500/20 to-transparent",
      dotColor: "bg-green-400",
    },
    // {
    //   icon: <Bell className="w-5 h-5 text-blue-400" />,
    //   title: "Beta Testing",
    //   description: "Limited beta release with selected students",
    //   date: "Apr 2026",
    //   status: { text: "upcoming", className: "bg-blue-900/40 text-blue-400 border border-blue-400/30" },
    //   glow: "from-blue-500/20 to-transparent",
    //   dotColor: "bg-blue-400",
    // },
    // {
    //   icon: <Rocket className="w-5 h-5 text-indigo-400" />,
    //   title: "Official Launch",
    //   description: "Full platform launch with all courses available",
    //   date: "May 2026",
    //   status: { text: "upcoming", className: "bg-indigo-900/40 text-indigo-400 border border-indigo-400/30" },
    //   glow: "from-indigo-500/20 to-transparent",
    //   dotColor: "bg-indigo-400",
    // },
  ];

  return (
    <section id="launch-updates" className="py-20 bg-gradient-to-b from-slate-900 to-slate-950 mt-0 relative overflow-hidden">
      {/* Animated star field */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/40 pointer-events-none"
          style={{
            width: Math.random() * 2 + 1,
            height: Math.random() * 2 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{ opacity: [0.1, 0.6, 0.1], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 3 }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div variants={fadeUp}>
            <motion.div
              className="inline-flex items-center gap-2 border border-cyan-400/20 text-cyan-400/70 text-xs font-mono px-4 py-1.5 rounded-full mb-6 bg-cyan-400/5"
              animate={{ borderColor: ["rgba(34,211,238,0.2)", "rgba(34,211,238,0.5)", "rgba(34,211,238,0.2)"] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🚀 We're Live!
            </motion.div>
          </motion.div>
          <motion.h2 className="text-3xl sm:text-4xl font-bold text-white" variants={fadeUp}>
            Our{" "}
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Story
            </motion.span>
          </motion.h2>
          <motion.p
            className="mt-3 text-blue-100/60 max-w-3xl mx-auto"
            variants={fadeUp}
          >
            WikkiAI is live and growing! Here's a look at the milestones we've achieved on our journey to building India's best tech education platform.
          </motion.p>
        </motion.div>

        {/* 3D Neural Network Visualizer */}
        <motion.div
          className="mb-8 relative rounded-2xl overflow-hidden border border-purple-500/15 bg-slate-900/50 shadow-2xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="absolute top-4 left-4 z-10 text-purple-400/70 text-sm font-mono"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            {'<'} AI Learning Model {'>'}
          </motion.div>
          <motion.div
            className="absolute bottom-4 right-4 z-10 text-purple-400/40 text-xs font-mono"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          >
            Interactive — move your mouse
          </motion.div>
          {/* Scan line */}
          <motion.div
            className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/30 to-transparent z-10 pointer-events-none"
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear", repeatDelay: 2.5 }}
          />
          <div className="w-full h-[340px] md:h-[420px] pointer-events-none md:pointer-events-auto">
            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center">
                <motion.div
                  className="w-10 h-10 rounded-full border-2 border-purple-500 border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </div>
            }>
              <NeuralNetwork3D className="w-full h-full" />
            </Suspense>
          </div>
        </motion.div>

        {/* 3D Stats Visualizer */}
        <motion.div
          className="mb-14 relative rounded-2xl overflow-hidden border border-blue-500/15 bg-slate-900/50 shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="absolute top-4 left-4 z-10 text-blue-400/60 text-xs font-mono"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            {'<'} Platform Stats {'>'}
          </motion.div>
          {/* Animated scan line */}
          <motion.div
            className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent z-10 pointer-events-none"
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
          />
          <div className="w-full h-[340px] md:h-[400px] pointer-events-none md:pointer-events-auto">
            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center">
                <motion.div
                  className="w-10 h-10 rounded-full border-2 border-blue-500 border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </div>
            }>
              <StatsViz3D className="w-full h-full" />
            </Suspense>
          </div>
        </motion.div>


        <motion.div
          className="grid gap-6 grid-cols-1 sm:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ duration: 0.25 }}
            >
              <Card className="border border-white/8 shadow-xl bg-slate-800/60 backdrop-blur-sm hover:bg-slate-700/60 transition-all duration-300 h-full overflow-hidden relative">
                {/* Glow gradient */}
                <motion.div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${phase.glow}`}
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2 + index * 0.5, repeat: Infinity, delay: index * 0.3 }}
                />
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <motion.div
                      className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-700"
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 2.5 + index * 0.3, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
                    >
                      {phase.icon}
                    </motion.div>
                    <Badge className={`${phase.status.className} text-[10px] px-2 py-0.5 rounded-full`}>
                      {phase.status.text}
                    </Badge>
                  </div>
                  <CardTitle className="text-base font-semibold text-white">
                    {phase.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 text-sm text-blue-100/60">
                  <p className="mb-4 leading-relaxed">{phase.description}</p>
                  {/* <div className="flex items-center gap-2 text-xs text-blue-300/50">
                    <Clock className="w-3.5 h-3.5" /> {phase.date}
                  </div> */}
                </CardContent>

                {/* Bottom pulse dot */}
                <div className="px-6 pb-4 flex items-center gap-2">
                  <motion.div
                    className={`w-2 h-2 rounded-full ${phase.dotColor}`}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 }}
                  />
                  <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Stay Updated card – commented out (waitlist closed)
        <motion.div
          className="grid gap-6 sm:grid-cols-2 mt-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          … email/waitlist card …
        </motion.div>
        */}
      </div>
    </section>
  );
}
