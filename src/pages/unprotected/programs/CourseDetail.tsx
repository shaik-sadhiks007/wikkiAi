import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Star, CheckCircle2, ArrowLeft, BookOpen, Award, Briefcase, ShoppingCart, Heart } from "lucide-react";
import SiteHeader from "@/components/landingpage/SiteHeader";
import SiteFooter from "@/components/landingpage/SiteFooter";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addToCart } from "@/redux/slices/cartSlice";
import { addToWishlist } from "@/redux/slices/wishlistSlice";
import { useState, useEffect } from "react";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

interface Course {
    _id: string;
    title: string;
    description: string;
    fullDescription?: string;
    price: number;
    originalPrice?: number;
    duration: string;
    students?: string;
    rating?: number;
    level: string;
    category: string;
    image?: string;
    modules?: Array<{ title: string; topics: string[] }>;
    learningOutcomes?: string[];
    prerequisites?: string[];
    careerPaths?: string[];
    features?: string[];
}

export default function CourseDetail() {
    const { courseId } = useParams<{ courseId: string }>();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user } = useAppSelector((state) => state.auth);
    const [isInCart, setIsInCart] = useState(false);
    const [isInWishlist, setIsInWishlist] = useState(false);
    const [course, setCourse] = useState<Course | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCourse = async () => {
            if (!courseId) {
                setError("No course ID provided");
                setIsLoading(false);
                return;
            }

            try {
                setIsLoading(true);
                const response = await axios.get(`${API_BASE_URL}/api/courses/${courseId}`);
                setCourse(response.data.course);
            } catch (err: any) {
                console.error("Failed to fetch course:", err);
                setError(err.response?.data?.message || "Failed to load course");
            } finally {
                setIsLoading(false);
            }
        };

        fetchCourse();
    }, [courseId]);

    if (isLoading) {
        return (
            <main>
                <SiteHeader />
                <section className="py-20 bg-gray-50 min-h-screen">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading course details...</p>
                    </div>
                </section>
                <SiteFooter />
            </main>
        );
    }

    if (error || !course) {
        return (
            <main>
                <SiteHeader />
                <section className="py-20 bg-gray-50 min-h-screen">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">Course Not Found</h1>
                        <p className="text-gray-600 mb-8">{error || "The course you're looking for doesn't exist."}</p>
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
                            {course.modules && course.modules.length > 0 && (
                                <Card className="border-0 shadow-lg">
                                    <CardHeader>
                                        <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                            <BookOpen className="w-6 h-6 text-blue-600" />
                                            Course Curriculum
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-6">
                                            {course.modules.map((module, index) => (
                                                <div key={index} className="border-l-4 border-blue-600 pl-4">
                                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                                        Module {index + 1}: {module.title}
                                                    </h3>
                                                    <ul className="space-y-2">
                                                        {module.topics.map((topic, topicIndex) => (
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
                            )}

                            {/* Learning Outcomes */}
                            {course.learningOutcomes && course.learningOutcomes.length > 0 && (
                                <Card className="border-0 shadow-lg">
                                    <CardHeader>
                                        <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                            <Award className="w-6 h-6 text-blue-600" />
                                            What You'll Learn
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="space-y-3">
                                            {course.learningOutcomes.map((outcome, index) => (
                                                <li key={index} className="flex items-start gap-3">
                                                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                                                    <span className="text-gray-700">{outcome}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Career Paths */}
                            {course.careerPaths && course.careerPaths.length > 0 && (
                                <Card className="border-0 shadow-lg">
                                    <CardHeader>
                                        <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                            <Briefcase className="w-6 h-6 text-blue-600" />
                                            Career Opportunities
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            {course.careerPaths.map((path, index) => (
                                                <div key={index} className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                                                    <Briefcase className="w-5 h-5 text-blue-600" />
                                                    <span className="text-gray-700 font-medium">{path}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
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
                                            {course.prerequisites && course.prerequisites.length > 0 ? (
                                                course.prerequisites.map((prereq, index) => (
                                                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                                                        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                                                        <span>{prereq}</span>
                                                    </li>
                                                ))
                                            ) : (
                                                <li className="text-sm text-gray-600">No specific prerequisites</li>
                                            )}
                                        </ul>
                                    </div>

                                    <div className="pt-4 border-t border-gray-200">
                                        <div className="mb-4">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="text-3xl font-bold text-gray-900">₹{course.price}</span>
                                                {course.originalPrice && (
                                                    <span className="text-lg text-gray-500 line-through">₹{course.originalPrice}</span>
                                                )}
                                            </div>
                                            {course.originalPrice && (
                                                <p className="text-sm text-green-600 font-medium">
                                                    Save ₹{course.originalPrice - course.price}
                                                </p>
                                            )}
                                        </div>
                                        <Button
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg"
                                            onClick={() => {
                                                if (!user) {
                                                    navigate("/login");
                                                    return;
                                                }
                                                dispatch(addToCart(course._id));
                                                setIsInCart(true);
                                            }}
                                            disabled={isInCart}
                                        >
                                            <ShoppingCart className="w-5 h-5 mr-2" />
                                            {isInCart ? "Added to Cart" : "Add to Cart"}
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="w-full mt-3"
                                            onClick={() => {
                                                if (!user) {
                                                    navigate("/login");
                                                    return;
                                                }
                                                dispatch(addToWishlist(course._id));
                                                setIsInWishlist(true);
                                            }}
                                            disabled={isInWishlist}
                                        >
                                            <Heart className={`w-5 h-5 mr-2 ${isInWishlist ? "fill-red-500 text-red-500" : ""}`} />
                                            {isInWishlist ? "In Wishlist" : "Add to Wishlist"}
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

