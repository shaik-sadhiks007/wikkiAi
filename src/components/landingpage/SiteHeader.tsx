import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
import {  Menu, X } from "lucide-react";
import { Code } from "lucide-react";
import WaitlistModal from "./WaitlistModal";

export default function SiteHeader() {
    const [isOpen, setIsOpen] = useState(false);
    const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
    const close = () => setIsOpen(false);
    return (
        <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <Code className="w-6 h-6 text-blue-600" />
                        <span className="text-xl font-bold text-gray-900">WikkiAI</span>
                        {/* <Badge variant="secondary" className="bg-orange-100 text-orange-700 text-xs px-2 py-1">
                            Launching Soon
                        </Badge> */}
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link to="/programs" className="text-gray-600 hover:text-gray-900 font-medium">Programs</Link>
                        <Link to="/placements" className="text-gray-600 hover:text-gray-900 font-medium">Placements</Link>
                        <Link to="/#courses" className="text-gray-600 hover:text-gray-900 font-medium">Courses</Link>
                        <Link to="/#why-us" className="text-gray-600 hover:text-gray-900 font-medium">Why Us</Link>
                        <Link to="/#launch-updates" className="text-gray-600 hover:text-gray-900 font-medium">Launch Updates</Link>
                    </nav>

                    {/* Right side */}
                    <div className="flex items-center space-x-4">
                        {/* <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
                            <Bell className="w-5 h-5" />
                            <span className="hidden sm:inline text-sm font-medium">Get Notified</span>
                        </button> */}
                        <Button 
                            onClick={() => setIsWaitlistOpen(true)}
                            className="hidden sm:inline-flex bg-blue-600 hover:bg-blue-700 text-white px-6"
                        >
                            Join Waitlist
                        </Button>
                        {/* Mobile menu button */}
                        <button
                            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200"
                            aria-label="Open menu"
                            onClick={() => setIsOpen(true)}
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Offcanvas for mobile */}
            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-[1px] z-40"
                        onClick={close}
                    />
                    <div className="fixed top-0 right-0 h-full w-72 bg-white shadow-xl z-50 transform transition-transform duration-300 translate-x-0">
                        <div className="flex items-center justify-between px-4 h-16 border-b">
                            <Link to="/" className="flex items-center space-x-2">
                                <Code className="w-6 h-6 text-blue-600" />
                                <span className="text-lg font-semibold text-gray-900">WikkiAI</span>
                            </Link>
                            <button
                                className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-gray-100"
                                aria-label="Close menu"
                                onClick={close}
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <nav className="px-4 py-4 space-y-2">
                            <Link to="/programs" onClick={close} className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100">Programs</Link>
                            <Link to="/placements" onClick={close} className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100">Placements</Link>
                            <Link to="/#courses" onClick={close} className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100">Courses</Link>
                            <Link to="/#why-us" onClick={close} className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100">Why Us</Link>
                            <Link to="/#launch-updates" onClick={close} className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100">Launch Updates</Link>
                            <div className="pt-2">
                                <Button 
                                    onClick={() => {
                                        setIsWaitlistOpen(true);
                                        close();
                                    }}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                                >
                                    Join Waitlist
                                </Button>
                            </div>
                        </nav>
                    </div>
                </>
            )}
            
            {/* Waitlist Modal */}
            <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
        </header>
    );
}