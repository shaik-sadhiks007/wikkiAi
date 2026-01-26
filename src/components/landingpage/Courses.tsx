import { useMemo, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Star, ShoppingCart, Heart } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import axios from "axios";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addToCart } from "@/redux/slices/cartSlice";
import { addToWishlist, removeFromWishlist } from "@/redux/slices/wishlistSlice";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

interface Course {
    _id: string;
    title: string;
    description: string;
    duration: string;
    students?: string;
    rating?: number;
    level: "Beginner" | "Intermediate" | "Advanced";
    category: string;
    image?: string;
}

export default function Courses() {
    const [levelFilter, setLevelFilter] = useState<string>("All");
    const [categoryFilter, setCategoryFilter] = useState<string>("All");
    const [courses, setCourses] = useState<Course[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user } = useAppSelector((state) => state.auth);
    const { cart } = useAppSelector((state) => state.cart);
    const { wishlist } = useAppSelector((state) => state.wishlist);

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

    const isInCart = (courseId: string) => {
        return cart?.items?.some((item) => item.course._id === courseId) || false;
    };

    const isInWishlist = (courseId: string) => {
        return wishlist?.courses?.some((item) => item.course._id === courseId) || false;
    };

    const handleAddToCart = (courseId: string) => {
        if (!user) {
            navigate("/login");
            return;
        }
        dispatch(addToCart(courseId));
    };

    const handleToggleWishlist = (courseId: string) => {
        if (!user) {
            navigate("/login");
            return;
        }
        if (isInWishlist(courseId)) {
            dispatch(removeFromWishlist(courseId));
        } else {
            dispatch(addToWishlist(courseId));
        }
    };

    const filteredCourses = useMemo(() => {
        return courses.filter((c) => {
            const byLevel = levelFilter === "All" || c.level === levelFilter;
            const byCategory = categoryFilter === "All" || c.category === categoryFilter;
            return byLevel && byCategory;
        });
    }, [courses, levelFilter, categoryFilter]);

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
                {isLoading ? (
                    <div className="text-center text-gray-500 py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4">Loading courses...</p>
                    </div>
                ) : filteredCourses.length === 0 ? (
                    <div className="text-center text-gray-500 py-12">
                        <p>No courses available at the moment. Please check back later!</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredCourses.map((course) => (
                            <Card key={course._id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white border-0 shadow-lg overflow-hidden">
                                <Link to={`/programs/${course._id}`} className="block">
                                    <div className="relative h-48 w-full cursor-pointer">
                                        <img src={course.image} alt={course.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                        <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                                            <Badge className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                                                {course.level}
                                            </Badge>
                                            <Badge className="bg-white/90 text-gray-800 text-xs px-2 py-1 rounded-full shadow">
                                                {course.category}
                                            </Badge>
                                        </div>
                                    </div>
                                </Link>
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
                                    <div className="flex items-center gap-2 pt-2">
                                        <Button
                                            onClick={() => {
                                                if (isInCart(course._id)) {
                                                    navigate("/cart");
                                                } else {
                                                    handleAddToCart(course._id);
                                                }
                                            }}
                                            className={`flex-1 rounded-full group/btn transition-all ${isInCart(course._id)
                                                ? "bg-green-600 hover:bg-green-700"
                                                : "bg-blue-600 hover:bg-blue-700"
                                                } text-white`}
                                        >
                                            <ShoppingCart className="w-4 h-4 mr-2" />
                                            {isInCart(course._id) ? "Go to Cart" : "Add to Cart"}
                                        </Button>
                                        <Button
                                            onClick={() => handleToggleWishlist(course._id)}
                                            variant="outline"
                                            className={`px-4 rounded-full transition-all ${isInWishlist(course._id)
                                                ? "bg-red-50 border-red-300 text-red-600 hover:bg-red-100"
                                                : "hover:bg-gray-50"
                                                }`}
                                        >
                                            <Heart
                                                className={`w-5 h-5 ${isInWishlist(course._id) ? "fill-red-500 text-red-500" : ""
                                                    }`}
                                            />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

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