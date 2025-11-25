import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Star, Code, ArrowRight, CheckCircle2 } from "lucide-react";
import SiteHeader from "@/components/landingpage/SiteHeader";
import SiteFooter from "@/components/landingpage/SiteFooter";

export default function Programs() {
    const courses = [
        {
            id: 4,
            title: "SAP S/4HANA Fundamentals",
            description: "Understand SAP modules, business processes, and S/4HANA essentials",
            duration: "10 weeks",
            students: "600+",
            rating: 4.6,
            level: "Intermediate",
            category: "SAP",
            icon: <Code className="w-8 h-8 text-blue-600" />,
            image: "https://images.pexels.com/photos/574069/pexels-photo-574069.jpeg?auto=compress&cs=tinysrgb&w=600",
            features: [
                "Comprehensive SAP S/4HANA overview",
                "Business process understanding",
                "Hands-on practical exercises",
                "Industry expert mentorship",
                "Career guidance and support",
            ],
            learnMoreLink: "/programs/sap-s4hana",
        },
        {
            id: 5,
            title: "Web Development Essentials",
            description: "HTML, CSS, and JavaScript fundamentals to build modern responsive sites",
            duration: "8 weeks",
            students: "1k+",
            rating: 4.7,
            level: "Beginner",
            category: "Web Development",
            icon: <Code className="w-8 h-8 text-blue-600" />,
            image: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=600",
            features: [
                "HTML5 & CSS3 fundamentals",
                "JavaScript basics and ES6+",
                "Responsive design principles",
                "Real-world projects",
                "Portfolio development",
            ],
            learnMoreLink: "/programs/web-development",
        },
    ];

    return (
        <main>
            <SiteHeader />
            <section className="py-20 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                            Our <span className="text-blue-600">Programs</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Explore our comprehensive courses designed to help you master in-demand skills and advance your career.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {courses.map((course) => (
                            <Card key={course.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white border-0 shadow-lg overflow-hidden">
                                <div className="relative h-64 w-full">
                                    <img src={course.image} alt={course.title} className="h-full w-full object-cover" />
                                    <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                                        <Badge className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                                            {course.level}
                                        </Badge>
                                        <Badge className="bg-white/90 text-gray-800 text-xs px-3 py-1 rounded-full shadow">
                                            {course.category}
                                        </Badge>
                                    </div>
                                </div>
                                <CardHeader className="pb-3">
                                    <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                                        {course.title}
                                    </CardTitle>
                                    <CardDescription className="text-gray-600 leading-relaxed text-base">
                                        {course.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between text-sm text-gray-600">
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            <span>{course.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Users className="w-4 h-4" />
                                            <span>{course.students}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                            <span>{course.rating}</span>
                                        </div>
                                    </div>

                                    <div className="pt-2 border-t border-gray-200">
                                        <h4 className="font-semibold text-gray-900 mb-3">What you'll learn:</h4>
                                        <ul className="space-y-2">
                                            {course.features.map((feature, index) => (
                                                <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                                                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="pt-4">
                                        <Link to={course.learnMoreLink}>
                                            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-full group/btn">
                                                Learn More
                                                <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                                            </Button>
                                        </Link>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <p className="text-gray-600 mb-6 text-lg">
                            Can't decide which program is right for you?
                        </p>
                        <Button variant="outline" className="px-8 py-3 text-lg">
                            Get Personalized Recommendations
                        </Button>
                    </div>
                </div>
            </section>
            <SiteFooter />
        </main>
    );
}

