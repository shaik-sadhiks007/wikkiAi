import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Star, Code, ArrowRight } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Courses() {
    const [levelFilter, setLevelFilter] = useState<string>("All");
    const [categoryFilter, setCategoryFilter] = useState<string>("All");

    const courses = [
        // {
        //     id: 1,
        //     title: "Full Stack Web Development",
        //     description: "Master MERN stack with real-world projects and industry best practices",
        //     duration: "16 weeks",
        //     students: "2.5k+",
        //     rating: 4.9,
        //     level: "Beginner",
        //     category: "Web Development",
        //     icon: <Code className="w-8 h-8 text-blue-600" />,
        //     image: appImages.course1Image,
        //     comingSoon: true,
        //     premium: true,
        // },
        // {
        //     id: 2,
        //     title: "React Native Mobile Development",
        //     description: "Build cross-platform mobile apps with React Native and modern tools",
        //     duration: "12 weeks",
        //     students: "1.2k+",
        //     rating: 4.7,
        //     level: "Intermediate",
        //     category: "Mobile Development",
        //     icon: <Smartphone className="w-8 h-8 text-green-600" />,
        //     image: appImages.course2Image,
        //     comingSoon: true,
        //     premium: true,
        // },
        // {
        //     id: 3,
        //     title: "Data Science & Machine Learning",
        //     description: "Learn Python, ML algorithms, and data analysis with hands-on projects",
        //     duration: "20 weeks",
        //     students: "1.8k+",
        //     rating: 4.8,
        //     level: "Intermediate",
        //     category: "Data Science",
        //     icon: <Brain className="w-8 h-8 text-purple-600" />,
        //     image: appImages.course2Image,
        //     comingSoon: true,
        //     premium: true,
        // },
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
            comingSoon: true,
            premium: true,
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
            comingSoon: true,
            premium: true,
            learnMoreLink: "/programs/web-development",
        },
    ];

    const filteredCourses = useMemo(() => {
        return courses.filter((c) => {
            const byLevel = levelFilter === "All" || c.level === levelFilter;
            const byCategory = categoryFilter === "All" || c.category === categoryFilter;
            return byLevel && byCategory;
        });
    }, [levelFilter, categoryFilter]);

    return (
        <section id="courses" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                        Our <span className="text-blue-600">Courses</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Explore our comprehensive courses designed to help you master in-demand skills and advance your career.
                    </p>
                </div>

                {/* Header + Filters */}
                <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                        <span className="text-gray-700 font-medium">Preview by:</span>
                        <Select value={levelFilter} onValueChange={setLevelFilter}>
                            <SelectTrigger className="w-40">
                                <SelectValue placeholder="All" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="All">All</SelectItem>
                                <SelectItem value="Beginner">Beginner</SelectItem>
                                <SelectItem value="Intermediate">Intermediate</SelectItem>
                                <SelectItem value="Advanced">Advanced</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                            <SelectTrigger className="w-full sm:w-64">
                                <SelectValue placeholder="All" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="All">All</SelectItem>
                                <SelectItem value="Web Development">Web Development</SelectItem>
                                <SelectItem value="Mobile Development">Mobile Development</SelectItem>
                                <SelectItem value="Data Science">Data Science</SelectItem>
                                <SelectItem value="AI/ML">AI/ML</SelectItem>
                                <SelectItem value="DevOps">DevOps</SelectItem>
                                <SelectItem value="Cybersecurity">Cybersecurity</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Courses Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map((course) => (
                        <Card key={course.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white border-0 shadow-lg overflow-hidden">
                            <div className="relative h-48 w-full">
                                <img src={course.image} alt={course.title} className="h-full w-full object-cover" />
                                <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                                    <Badge className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                                        {course.level}
                                    </Badge>
                                    <Badge className="bg-white/90 text-gray-800 text-xs px-2 py-1 rounded-full shadow">
                                        {course.category}
                                    </Badge>
                                </div>
                                {/* {course.comingSoon && (
                                    <div className="absolute bottom-3 left-3">
                                        <Badge className="bg-orange-100 text-orange-700 text-xs px-3 py-1 rounded-full">
                                            <span className="inline-flex items-center gap-1">
                                                <Clock className="w-3 h-3" /> Coming Soon
                                            </span>
                                        </Badge>
                                    </div>
                                )} */}
                            </div>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                                    {course.title}
                                </CardTitle>
                                <CardDescription className="text-gray-600 leading-relaxed">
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
                                <div className="flex items-center justify-between pt-2 gap-2">
                                    <Link to={course.learnMoreLink || "/programs"} className="flex-1">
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

                {/* Bottom CTA */}
                <div className="text-center mt-16">
                    <p className="text-gray-600 mb-6">
                        Can't decide? Get personalized course recommendations based on your career goals.
                    </p>
                    <Button variant="outline" className="px-8 py-3 text-lg">
                        Get Course Recommendations
                    </Button>
                </div>
            </div>
        </section>
    );
}