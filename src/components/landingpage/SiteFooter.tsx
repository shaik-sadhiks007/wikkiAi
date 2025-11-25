// import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Code } from "lucide-react";

export default function SiteFooter() {
    const quickLinks = [
        { label: "Programs", href: "/programs" },
        { label: "Placements", href: "/placements" },
        { label: "Courses", href: "/#courses" },
        { label: "Why Us", href: "/#why-us" },
        { label: "Launch Updates", href: "/#launch-updates" },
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

    return (
        <footer className="bg-[#0c1321] text-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid gap-12 md:grid-cols-12">
                    <div className="md:col-span-5">
                        <Link to="/" className="flex items-center gap-3 text-white text-2xl font-bold">
                            <Code className="w-6 h-6 text-blue-600" />
                            <span>WikkiAI</span>
                            {/* <Badge className="bg-orange-500 text-white rounded-full px-3 py-1 text-xs">Launching Soon</Badge> */}
                        </Link>
                        <p className="mt-6 leading-relaxed text-slate-400 max-w-lg">
                            Building India's most comprehensive tech education platform.
                            We're on a mission to make world-class tech education accessible to every Indian student.
                        </p>
                        <div className="mt-8 flex items-center gap-4">
                            {[
                                { icon: <Facebook className="w-5 h-5" />, href: "#" },
                                { icon: <Twitter className="w-5 h-5" />, href: "#" },
                                { icon: <Linkedin className="w-5 h-5" />, href: "#" },
                                { icon: <Instagram className="w-5 h-5" />, href: "#" },
                            ].map((item, idx) => (
                                <a
                                    key={idx}
                                    href={item.href}
                                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-800/60 text-slate-200 hover:bg-slate-700 transition"
                                >
                                    {item.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="md:col-span-3">
                        <h3 className="text-white text-xl font-semibold mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    {link.href.startsWith("/") ? (
                                        <Link to={link.href} className="hover:text-white transition">
                                            {link.label}
                                        </Link>
                                    ) : (
                                        <a href={link.href} className="hover:text-white transition">
                                            {link.label}
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <h3 className="text-white text-xl font-semibold mb-6">Upcoming Courses</h3>
                        <ul className="space-y-4">
                            {upcomingCourses.map((c) => (
                                <li key={c} className="hover:text-white transition">{c}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-400">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Terms of Service</a>
                        <Link to="/contact" className="hover:text-white">Contact Us</Link>
                        <a href="mailto:support@wikkiai.com" className="hover:text-white">Support</a>
                        <span className="text-slate-400">Email: <a href="mailto:support@wikkiai.com" className="hover:text-white">support@wikkiai.com</a></span>
                    </div>
                    {/* <div className="text-sm text-slate-400">
                        © 2024 WikkiAI. Made with <Heart className="inline w-4 h-4 text-red-500 mx-1" /> for Indian Students.
                    </div> */}
                </div>
            </div>
        </footer>
    );
}
