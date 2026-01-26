import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Star, ArrowRight, CheckCircle2, ShoppingCart, Heart } from "lucide-react";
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
    features?: string[];
}

export default function Programs() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user } = useAppSelector((state) => state.auth);
    const [addedToCart, setAddedToCart] = useState<Record<string, boolean>>({});
    const [addedToWishlist, setAddedToWishlist] = useState<Record<string, boolean>>({});
    const [courses, setCourses] = useState<Course[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            setIsLoading(true);
            const response = await axios.get(`${API_BASE_URL}/api/courses`);
            setCourses(response.data.courses || []);
        } catch (error) {
            console.error("Failed to fetch courses:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddToCart = (courseId: string) => {
        if (!user) {
            navigate("/login");
            return;
        }
        dispatch(addToCart(courseId));
        setAddedToCart({ ...addedToCart, [courseId]: true });
    };

    const handleAddToWishlist = (courseId: string) => {
        if (!user) {
            navigate("/login");
            return;
        }
        dispatch(addToWishlist(courseId));
        setAddedToWishlist({ ...addedToWishlist, [courseId]: true });
    };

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

                    {isLoading ? (
                        <div className="text-center text-gray-500 py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                            <p className="mt-4">Loading courses...</p>
                        </div>
                    ) : courses.length === 0 ? (
                        <div className="text-center text-gray-500 py-12">
                            <p>No courses available at the moment. Please check back later!</p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 gap-8">
                            {courses.map((course) => (
                                <Card key={course._id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white border-0 shadow-lg overflow-hidden">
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
                                                {course.features?.map((feature, index) => (
                                                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                                                        <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                                        <span>{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="pt-4 space-y-3">
                                            <div className="flex items-center gap-3">
                                                <span className="text-2xl font-bold text-gray-900">₹{course.price}</span>
                                                {course.originalPrice && (
                                                    <span className="text-lg text-gray-500 line-through">₹{course.originalPrice}</span>
                                                )}
                                            </div>
                                            <div className="flex gap-2">
                                                <Button
                                                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                                                    onClick={() => handleAddToCart(course._id)}
                                                    disabled={addedToCart[course._id]}
                                                >
                                                    <ShoppingCart className="w-4 h-4 mr-2" />
                                                    {addedToCart[course._id] ? "Added" : "Add to Cart"}
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    onClick={() => handleAddToWishlist(course._id)}
                                                    disabled={addedToWishlist[course._id]}
                                                >
                                                    <Heart className={`w-4 h-4 ${addedToWishlist[course._id] ? "fill-red-500 text-red-500" : ""}`} />
                                                </Button>
                                            </div>
                                            <Link to={`/programs/${course._id}`}>
                                                <Button variant="outline" className="w-full">
                                                    Learn More
                                                    <ArrowRight className="w-4 h-4 ml-2" />
                                                </Button>
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}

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


