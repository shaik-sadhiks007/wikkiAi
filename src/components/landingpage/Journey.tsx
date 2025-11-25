
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, FileText, Rocket, Bell, Clock } from "lucide-react";

export default function Journey() {
    const phases = [
        {
            icon: <CheckCircle2 className="w-5 h-5 text-green-600" />,
            title: "Platform Development",
            description: "Core platform architecture and design completed",
            date: "Dec 2024",
            status: { text: "completed", className: "bg-green-100 text-green-700" },
        },
        {
            icon: <FileText className="w-5 h-5 text-orange-500" />,
            title: "Course Content Creation",
            description: "Expert instructors creating comprehensive course materials",
            date: "Jan 2025",
            status: { text: "in progress", className: "bg-orange-100 text-orange-700" },
        },
        {
            icon: <Bell className="w-5 h-5 text-blue-600" />,
            title: "Beta Testing",
            description: "Limited beta release with selected students",
            date: "Feb 2025",
            status: { text: "upcoming", className: "bg-blue-100 text-blue-700" },
        },
        {
            icon: <Rocket className="w-5 h-5 text-indigo-600" />,
            title: "Official Launch",
            description: "Full platform launch with all courses available",
            date: "Mar 2025",
            status: { text: "upcoming", className: "bg-blue-100 text-blue-700" },
        },
    ];

    return (
        <section id="launch-updates" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                        Our <span className="text-blue-600">Launch Journey</span>
                    </h2>
                    <p className="mt-3 text-gray-600 max-w-3xl mx-auto">
                        We're working hard to bring you the best tech education platform. Here's our roadmap
                        to launch and beyond.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {phases.map((phase, index) => (
                        <Card key={index} className="border-0 shadow-md bg-white/90">
                            <CardHeader className="pb-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100">
                                        {phase.icon}
                                    </div>
                                    <Badge className={`${phase.status.className} text-[10px] px-2 py-0.5 rounded-full`}>{phase.status.text}</Badge>
                                </div>
                                <CardTitle className="text-base font-semibold text-gray-900">
                                    {phase.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-0 text-sm text-gray-600">
                                <p className="mb-4 leading-relaxed">{phase.description}</p>
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                    <Clock className="w-3.5 h-3.5" /> {phase.date}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-6 sm:grid-cols-2 mt-8">
                    <Card className="border-0 shadow-md bg-white/90">
                        <CardHeader className="pb-2">
                            <div className="flex items-center gap-2 text-blue-700 font-semibold">
                                <Bell className="w-5 h-5" />
                                <span>Stay Updated</span>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-gray-600 text-sm">
                                Get exclusive updates about our launch, early bird pricing, and be the first
                                to access our courses.
                            </p>
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <Input placeholder="Enter your email address" className="sm:flex-1" />
                                <Button className="bg-blue-600 hover:bg-blue-700">Join Waitlist</Button>
                            </div>
                            <p className="text-sm text-gray-500">
                                Questions? Email{' '}
                                <a href="mailto:support@wikkiai.com" className="text-blue-600 hover:underline">support@wikkiai.com</a>
                            </p>
                        </CardContent>
                    </Card>

                    {/* <Card className="border-0 shadow-md bg-white/90">
                        <CardHeader className="pb-2">
                            <div className="flex items-center gap-2 text-purple-700 font-semibold">
                                <Rocket className="w-5 h-5" />
                                <span>Early Access</span>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-gray-600 text-sm">
                                Join our beta program and get early access to courses, provide feedback,
                                and help shape the platform.
                            </p>
                            <ul className="space-y-2 text-sm text-gray-700">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Free access to beta courses</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 50% discount on launch pricing</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Direct feedback channel to founders</li>
                            </ul>
                            <div>
                                <Button className="bg-purple-600 hover:bg-purple-700 w-full sm:w-auto">Apply for Beta</Button>
                            </div>
                        </CardContent>
                    </Card> */}
                </div>
            </div>
        </section>
    );
}
