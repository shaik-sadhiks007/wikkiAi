import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Star, CheckCircle2, ArrowLeft, BookOpen, Award, Briefcase } from "lucide-react";
import SiteHeader from "@/components/landingpage/SiteHeader";
import SiteFooter from "@/components/landingpage/SiteFooter";

export default function CourseDetail() {
    const { courseId } = useParams<{ courseId: string }>();

    const courses: Record<string, any> = {
        "sap-s4hana": {
            id: 4,
            title: "SAP S/4HANA Fundamentals",
            description: "Master SAP S/4HANA with comprehensive training on modules, business processes, and enterprise resource planning essentials. This course is designed for professionals looking to build a career in SAP consulting and implementation.",
            fullDescription: "Our SAP S/4HANA Fundamentals course provides you with a deep understanding of SAP's next-generation ERP system. You'll learn about core modules, business processes, and how to navigate the S/4HANA environment. This course is perfect for beginners and professionals looking to transition into SAP roles.",
            duration: "10 weeks",
            students: "600+",
            rating: 4.6,
            level: "Intermediate",
            category: "SAP",
            image: "https://images.pexels.com/photos/574069/pexels-photo-574069.jpeg?auto=compress&cs=tinysrgb&w=600",
            modules: [
                {
                    title: "Introduction to SAP S/4HANA",
                    topics: ["SAP S/4HANA Overview", "System Architecture", "User Interface Navigation", "Basic Configuration"],
                },
                {
                    title: "Core Modules",
                    topics: ["Financial Accounting (FI)", "Controlling (CO)", "Sales and Distribution (SD)", "Materials Management (MM)"],
                },
                {
                    title: "Business Processes",
                    topics: ["Order to Cash", "Procure to Pay", "Record to Report", "Business Process Integration"],
                },
                {
                    title: "Advanced Topics",
                    topics: ["SAP Analytics", "Fiori Apps", "Customization", "Best Practices"],
                },
            ],
            learningOutcomes: [
                "Understand SAP S/4HANA architecture and navigation",
                "Master core SAP modules and their integration",
                "Implement end-to-end business processes",
                "Configure and customize SAP systems",
                "Prepare for SAP certification exams",
            ],
            prerequisites: [
                "Basic understanding of business processes",
                "Familiarity with enterprise software concepts",
                "No prior SAP experience required",
            ],
            careerPaths: [
                "SAP Consultant",
                "SAP Functional Analyst",
                "SAP Business Analyst",
                "ERP Implementation Specialist",
            ],
        },
        "web-development": {
            id: 5,
            title: "Web Development Essentials",
            description: "Learn HTML, CSS, and JavaScript fundamentals to build modern, responsive websites. Perfect for beginners starting their journey in web development.",
            fullDescription: "This comprehensive web development course covers everything you need to know to build beautiful, responsive websites from scratch. You'll start with HTML structure, move to CSS styling, and then dive into JavaScript to add interactivity. By the end, you'll have built multiple projects and have a portfolio ready to showcase.",
            duration: "8 weeks",
            students: "1k+",
            rating: 4.7,
            level: "Beginner",
            category: "Web Development",
            image: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=600",
            modules: [
                {
                    title: "HTML Fundamentals",
                    topics: ["HTML5 Structure", "Semantic Elements", "Forms and Inputs", "Media Elements"],
                },
                {
                    title: "CSS Styling",
                    topics: ["CSS Basics", "Flexbox and Grid", "Responsive Design", "CSS Animations"],
                },
                {
                    title: "JavaScript Basics",
                    topics: ["Variables and Data Types", "Functions and Control Flow", "DOM Manipulation", "Event Handling"],
                },
                {
                    title: "Modern JavaScript",
                    topics: ["ES6+ Features", "Async/Await", "Fetch API", "Project Building"],
                },
            ],
            learningOutcomes: [
                "Build responsive websites using HTML5 and CSS3",
                "Write clean, maintainable JavaScript code",
                "Implement interactive features and animations",
                "Create a professional portfolio website",
                "Understand modern web development practices",
            ],
            prerequisites: [
                "Basic computer skills",
                "No prior programming experience required",
                "Willingness to learn and practice",
            ],
            careerPaths: [
                "Frontend Developer",
                "Web Developer",
                "UI/UX Developer",
                "Full Stack Developer (with further training)",
            ],
        },
    };

    const course = courses[courseId || ""];

    if (!course) {
        return (
            <main>
                <SiteHeader />
                <section className="py-20 bg-gray-50 min-h-screen">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">Course Not Found</h1>
                        <p className="text-gray-600 mb-8">The course you're looking for doesn't exist.</p>
                        <Link to="/programs">
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back to Programs
                            </Button>
                        </Link>
                    </div>
                </section>
                <SiteFooter />
            </main>
        );
    }

    return (
        <main>
            <SiteHeader />
            <section className="py-20 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Back Button */}
                    <Link to="/programs" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Programs
                    </Link>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Course Header */}
                            <Card className="border-0 shadow-lg overflow-hidden">
                                <div className="relative h-64 w-full">
                                    <img src={course.image} alt={course.title} className="h-full w-full object-cover" />
                                    <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                                        <Badge className="bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full">
                                            {course.level}
                                        </Badge>
                                        <Badge className="bg-white/90 text-gray-800 text-sm px-3 py-1 rounded-full shadow">
                                            {course.category}
                                        </Badge>
                                    </div>
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-3xl font-bold text-gray-900">{course.title}</CardTitle>
                                    <p className="text-gray-600 text-lg mt-2">{course.description}</p>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center gap-6 text-gray-600 mb-4">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-5 h-5" />
                                            <span>{course.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Users className="w-5 h-5" />
                                            <span>{course.students} students</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                            <span>{course.rating}</span>
                                        </div>
                                    </div>
                                    <p className="text-gray-700 leading-relaxed">{course.fullDescription}</p>
                                </CardContent>
                            </Card>

                            {/* Course Modules */}
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                        <BookOpen className="w-6 h-6 text-blue-600" />
                                        Course Curriculum
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-6">
                                        {course.modules.map((module: any, index: number) => (
                                            <div key={index} className="border-l-4 border-blue-600 pl-4">
                                                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                                    Module {index + 1}: {module.title}
                                                </h3>
                                                <ul className="space-y-2">
                                                    {module.topics.map((topic: string, topicIndex: number) => (
                                                        <li key={topicIndex} className="flex items-center gap-2 text-gray-600">
                                                            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                                                            <span>{topic}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Learning Outcomes */}
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                        <Award className="w-6 h-6 text-blue-600" />
                                        What You'll Learn
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-3">
                                        {course.learningOutcomes.map((outcome: string, index: number) => (
                                            <li key={index} className="flex items-start gap-3">
                                                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                                                <span className="text-gray-700">{outcome}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>

                            {/* Career Paths */}
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                        <Briefcase className="w-6 h-6 text-blue-600" />
                                        Career Opportunities
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        {course.careerPaths.map((path: string, index: number) => (
                                            <div key={index} className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                                                <Briefcase className="w-5 h-5 text-blue-600" />
                                                <span className="text-gray-700 font-medium">{path}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1">
                            <Card className="border-0 shadow-lg sticky top-24">
                                <CardHeader>
                                    <CardTitle className="text-xl font-bold text-gray-900">Course Details</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-3">Prerequisites</h3>
                                        <ul className="space-y-2">
                                            {course.prerequisites.map((prereq: string, index: number) => (
                                                <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                                                    <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                                                    <span>{prereq}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="pt-4 border-t border-gray-200">
                                        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg">
                                            Enroll Now
                                        </Button>
                                        <Button variant="outline" className="w-full mt-3">
                                            Add to Wishlist
                                        </Button>
                                    </div>

                                    <div className="pt-4 border-t border-gray-200">
                                        <p className="text-sm text-gray-600 mb-2">Have questions?</p>
                                        <Link to="/contact">
                                            <Button variant="outline" className="w-full">
                                                Contact Us
                                            </Button>
                                        </Link>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>
            <SiteFooter />
        </main>
    );
}

