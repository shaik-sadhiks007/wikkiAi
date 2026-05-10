import { Suspense, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Play, Target, Zap } from "lucide-react";
import appImages from "@/constants/appImages";
// import WaitlistModal from "./WaitlistModal";
import visionVideo from "@/assets/videos/vision.mp4";
import HeroScene3D from "@/components/3d/HeroScene3D";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const statVariants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.15, duration: 0.5, type: "spring" as const, stiffness: 200 },
  }),
};

const techBadgeVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.8 + i * 0.08, duration: 0.4 },
  }),
};

export default function Hero() {
  // const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const techs = ['React', 'Node.js', 'Python', 'AI/ML', 'Cloud', 'DevOps'];

  return (
    <section
      ref={ref}
      className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 pb-10 pt-5 relative overflow-hidden min-h-screen flex items-center"
    >
      {/* Full-page interactive 3D background – pointer-events-none on mobile so touch scroll isn't blocked */}
      <div className="absolute inset-0 z-0 pointer-events-none md:pointer-events-auto">
        <Suspense fallback={null}>
          <HeroScene3D className="w-full h-full" />
        </Suspense>
      </div>

      {/* Animated gradient orbs – pure CSS (no JS per-frame cost) */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl pointer-events-none"
        style={{ animation: 'hero-orb-a 6s ease-in-out infinite' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-purple-600/10 blur-3xl pointer-events-none"
        style={{ animation: 'hero-orb-b 8s ease-in-out infinite 1s' }}
      />
      <div
        className="absolute top-1/2 right-10 w-48 h-48 rounded-full bg-cyan-500/8 blur-2xl pointer-events-none"
        style={{ animation: 'hero-orb-c 7s ease-in-out infinite 2s' }}
      />

      {/* Dark gradient overlay so text stays readable */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-950/70 via-blue-950/50 to-transparent pointer-events-none" />

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <motion.div
                className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-400/30 text-blue-300 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm cursor-default"
                whileHover={{ scale: 1.05, borderColor: "rgba(96,165,250,0.6)", backgroundColor: "rgba(59,130,246,0.2)" }}
                transition={{ duration: 0.2 }}
              >
                <span
                  className="w-2 h-2 rounded-full bg-blue-400 inline-block"
                  style={{ animation: 'hero-badge-pulse 1.5s ease-in-out infinite' }}
                />
                🚀 India's Premier Tech Education Platform
              </motion.div>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                className="text-5xl lg:text-6xl font-bold leading-tight text-white"
                variants={fadeUp}
              >
                The Future of{" "}
                <span
                  className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400"
                  style={{ backgroundSize: "200% 200%", animation: 'hero-gradient-shift 4s linear infinite', display: 'inline' }}
                >
                  Tech Education
                </span>
                {" "}in India
              </motion.h1>
              <motion.p
                className="text-xl text-blue-100/75 leading-relaxed max-w-lg"
                variants={fadeUp}
              >
                We're building India's most comprehensive tech education platform. Premium courses, expert mentorship, and career support designed specifically for Indian students and the Indian job market.
              </motion.p>
            </div>

            <motion.div className="flex flex-col sm:flex-row gap-4" variants={fadeUp}>
              {/* <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  onClick={() => setIsWaitlistOpen(true)}
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white px-8 py-3 text-lg shadow-lg shadow-blue-700/40 transition-all relative overflow-hidden group"
                >
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0"
                    style={{ animation: 'hero-shimmer 3s linear infinite' }}
                  />
                  Join Our Waitlist →
                </Button>
              </motion.div> */}
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                <a href={visionVideo} target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="outline"
                    className="flex items-center space-x-2 px-8 py-3 text-lg border-2 border-white/50 text-white bg-white/10 hover:bg-white/20 hover:border-white/80 backdrop-blur-sm transition-all"
                  >
                    <span style={{ animation: 'hero-play-pulse 1.5s ease-in-out infinite', display: 'inline-block' }}>
                      <Play className="w-5 h-5" />
                    </span>
                    <span>Watch Our Vision</span>
                  </Button>
                </a>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              {[
                { icon: <Target className="w-6 h-6 text-blue-400 mr-2" />, value: "6+", label: "Premium Courses" },
                { icon: <Zap className="w-6 h-6 text-purple-400 mr-2" />, value: "500+", label: "Students Waitlisted" },
                { icon: <Zap className="w-6 h-6 text-cyan-400 mr-2" />, value: "100%", label: "India Focused" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  custom={i}
                  variants={statVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover={{ scale: 1.1, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center justify-center mb-2">
                    {stat.icon}
                    <span className="text-3xl font-bold text-white">{stat.value}</span>
                  </div>
                  <p className="text-sm text-blue-200/60">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Tech stack preview row */}
            <div className="flex flex-wrap gap-2 pt-2">
              {techs.map((tech, i) => (
                <motion.span
                  key={tech}
                  custom={i}
                  variants={techBadgeVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover={{ scale: 1.15, y: -3, borderColor: "rgba(96,165,250,0.5)", color: "rgba(147,197,253,1)" }}
                  className="text-xs px-3 py-1 rounded-full border border-blue-400/25 text-blue-300/70 bg-blue-400/5 backdrop-blur-sm cursor-default transition-colors"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Right – floating image panel */}
          <motion.div
            className="flex items-center justify-center"
            variants={slideInRight}
            initial="hidden"
            animate="visible"
          >
            <div className="relative w-full max-w-xl">
              {/* glow ring */}
              <motion.div
                className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-600/20 via-cyan-500/10 to-purple-600/20 blur-2xl"
                animate={{ opacity: [0.5, 1, 0.5], scale: [0.97, 1.03, 0.97] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.img
                src={appImages.heroImage}
                alt="Students collaborating on tech projects"
                className="w-full h-100 object-cover rounded-2xl shadow-2xl border border-white/10 relative z-10"
                whileHover={{ scale: 1.02, rotate: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
              {/* floating badge top-right */}
              <motion.div
                className="absolute -top-4 -right-4 z-20 bg-slate-900/90 backdrop-blur-md border border-blue-400/30 rounded-xl p-3 shadow-xl"
                initial={{ opacity: 0, scale: 0, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.6, duration: 0.5, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <div className="grid grid-cols-3 gap-1">
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-sm ${i % 3 === 0 ? 'bg-blue-400' : i % 3 === 1 ? 'bg-cyan-400' : 'bg-purple-400'}`}
                      style={{ animation: `hero-dot-pulse 1.5s ease-in-out infinite ${i * 0.1}s` }}
                    />
                  ))}
                </div>
              </motion.div>
              {/* floating badge bottom-left */}
              <motion.div
                className="absolute -bottom-4 -left-4 z-20 bg-slate-900/90 backdrop-blur-md border border-green-400/30 rounded-xl px-4 py-2 shadow-xl"
                initial={{ opacity: 0, x: -30, y: 30 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6, type: "spring" }}
                whileHover={{ scale: 1.08 }}
              >
                <p className="text-green-400 text-xs font-semibold">✓ Placement Support</p>
                <p className="text-white/60 text-xs">Industry-Ready Graduates</p>
              </motion.div>

              {/* Floating orb decorations – CSS (no JS loop) */}
              <div
                className="absolute -top-8 left-1/2 w-4 h-4 rounded-full bg-cyan-400/60 blur-sm pointer-events-none"
                style={{ animation: 'hero-orb-float-y 3s ease-in-out infinite' }}
              />
              <div
                className="absolute top-1/2 -right-8 w-3 h-3 rounded-full bg-purple-400/60 blur-sm pointer-events-none"
                style={{ animation: 'hero-orb-float-x 4s ease-in-out infinite 1s' }}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} /> */}
    </section>
  );
}