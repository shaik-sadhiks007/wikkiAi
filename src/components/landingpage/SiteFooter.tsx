import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram, Code } from "lucide-react";
import { motion } from "framer-motion";

const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: "#", label: "Facebook" },
    { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
    { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" },
];

const quickLinks = [
    { label: "Programs", href: "/programs" },
    { label: "Placements", href: "/placements" },
    { label: "Courses", href: "/#courses" },
    { label: "Why Us", href: "/#why-us" },
    { label: "Our Story", href: "/#launch-updates" },
    { label: "Contact", href: "/contact" },
];

const upcomingCourses = [
    "Full Stack Development",
    "Data Science & ML",
    "Mobile Development",
    "AI & Deep Learning",
    "DevOps & Cloud",
    "Cybersecurity",
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

export default function SiteFooter() {
    return (
        <footer className="bg-[#0c1321] text-slate-300 relative overflow-hidden">
            {/* Animated gradient top border */}
            <motion.div
                className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"
                animate={{ opacity: [0.4, 1, 0.4], backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Background decorative orbs */}
            <motion.div
                className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-blue-700/5 blur-3xl pointer-events-none"
                animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute top-0 right-1/4 w-56 h-56 rounded-full bg-purple-700/5 blur-3xl pointer-events-none"
                animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
                <motion.div
                    className="grid gap-12 md:grid-cols-12"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                >
                    {/* Brand column */}
                    <motion.div className="md:col-span-5" variants={itemVariants}>
                        <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.2 }}>
                            <Link to="/" className="flex items-center gap-3 text-white text-2xl font-bold">
                                <motion.div
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                >
                                    <Code className="w-6 h-6 text-blue-500" />
                                </motion.div>
                                <span>WikkiAI</span>
                            </Link>
                        </motion.div>
                        <motion.p
                            className="mt-6 leading-relaxed text-slate-400 max-w-lg"
                            variants={itemVariants}
                        >
                            Building India's most comprehensive tech education platform.
                            We're on a mission to make world-class tech education accessible to every Indian student.
                        </motion.p>
                        <motion.div className="mt-8 flex items-center gap-4" variants={itemVariants}>
                            {socialLinks.map((item, idx) => (
                                <motion.a
                                    key={idx}
                                    href={item.href}
                                    aria-label={item.label}
                                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-800/60 text-slate-200 hover:bg-blue-600 hover:text-white transition-colors"
                                    whileHover={{ scale: 1.15, y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {item.icon}
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div className="md:col-span-3" variants={itemVariants}>
                        <h3 className="text-white text-xl font-semibold mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            {quickLinks.map((link, index) => (
                                <motion.li
                                    key={link.label}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.06, duration: 0.4 }}
                                >
                                    <motion.span whileHover={{ x: 4 }} transition={{ duration: 0.2 }} className="inline-block">
                                        {link.href.startsWith("/") ? (
                                            <Link to={link.href} className="hover:text-white transition-colors flex items-center gap-1.5 group">
                                                <motion.span
                                                    className="w-1 h-1 rounded-full bg-blue-400/50 group-hover:bg-blue-400 transition-colors"
                                                    animate={{ scale: [1, 1.3, 1] }}
                                                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                                                />
                                                {link.label}
                                            </Link>
                                        ) : (
                                            <a href={link.href} className="hover:text-white transition-colors flex items-center gap-1.5 group">
                                                <motion.span
                                                    className="w-1 h-1 rounded-full bg-blue-400/50 group-hover:bg-blue-400 transition-colors"
                                                    animate={{ scale: [1, 1.3, 1] }}
                                                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                                                />
                                                {link.label}
                                            </a>
                                        )}
                                    </motion.span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Upcoming Courses */}
                    <motion.div className="md:col-span-4" variants={itemVariants}>
                        <h3 className="text-white text-xl font-semibold mb-6">Upcoming Courses</h3>
                        <ul className="space-y-4">
                            {upcomingCourses.map((c, index) => (
                                <motion.li
                                    key={c}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.07, duration: 0.4 }}
                                >
                                    <motion.span
                                        className="flex items-center gap-2 hover:text-white transition-colors cursor-default"
                                        whileHover={{ x: 4 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <motion.span
                                            className="w-1.5 h-1.5 rounded-full bg-cyan-400/50"
                                            animate={{ opacity: [0.4, 1, 0.4] }}
                                            transition={{ duration: 2, repeat: Infinity, delay: index * 0.25 }}
                                        />
                                        {c}
                                    </motion.span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </motion.div>

                {/* Bottom bar */}
                <motion.div
                    className="mt-10 pt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between relative"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    {/* Animated divider */}
                    <motion.div
                        className="absolute top-0 left-0 right-0 h-px"
                        style={{
                            background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.3), rgba(147,51,234,0.3), transparent)"
                        }}
                        animate={{ opacity: [0.4, 0.8, 0.4] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    />
                    <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-400">
                        {[
                            { label: "Privacy Policy", href: "#" },
                            { label: "Terms of Service", href: "#" },
                            { label: "Contact Us", href: "/contact", isLink: true },
                            { label: "Support", href: "mailto:support@wikkiai.com" },
                        ].map((item) => (
                            <motion.span key={item.label} whileHover={{ y: -1 }} transition={{ duration: 0.15 }}>
                                {item.isLink ? (
                                    <Link to={item.href} className="hover:text-white transition-colors">{item.label}</Link>
                                ) : (
                                    <a href={item.href} className="hover:text-white transition-colors">{item.label}</a>
                                )}
                            </motion.span>
                        ))}
                        <span className="text-slate-400">
                            Email:{" "}
                            <motion.a
                                href="mailto:support@wikkiai.com"
                                className="text-blue-400 hover:text-blue-300 transition-colors"
                                whileHover={{ scale: 1.05 }}
                            >
                                support@wikkiai.com
                            </motion.a>
                        </span>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
