import { useMemo, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Star, ShoppingCart, Heart, Sparkles } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import axios from "axios";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addToCart } from "@/redux/slices/cartSlice";
import { addToWishlist, removeFromWishlist } from "@/redux/slices/wishlistSlice";
import AnimatedCourseCard3D from "@/components/3d/AnimatedCourseCard3D";
import FloatingCode3D from "@/components/3d/FloatingCode3D";
import { motion, AnimatePresence } from "framer-motion";
import { Suspense } from "react";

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
    price?: number;
    originalPrice?: number;
}

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { delay: i * 0.08, duration: 0.55, ease: "easeOut" as const },
    }),
    exit: { opacity: 0, scale: 0.9, y: -10, transition: { duration: 0.3 } },
};

const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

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
            const response = await axios.get(`${API_BASE_URL}/courses`);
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
        if (!user) { navigate("/login"); return; }
        dispatch(addToCart(courseId));
    };

    const handleToggleWishlist = (courseId: string) => {
        if (!user) { navigate("/login"); return; }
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
        <section id="courses" className="py-20 bg-gray-50 relative overflow-hidden">
            {/* Floating code 3D background overlay */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
                <Suspense fallback={null}>
                    <FloatingCode3D className="w-full h-full" />
                </Suspense>
            </div>

            {/* Subtle animated background dots */}
            <div
                className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                    backgroundImage: `radial-gradient(circle, #94a3b8 1px, transparent 1px)`,
                    backgroundSize: '32px 32px',
                }}
            />
            {/* Top gradient fade */}
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-gray-50 to-transparent z-10 pointer-events-none" />
            {/* Bottom gradient fade */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-gray-50 to-transparent z-10 pointer-events-none" />

            {/* Ambient glow blobs */}
            <motion.div
                className="absolute top-32 right-16 w-80 h-80 rounded-full bg-blue-200/30 blur-3xl pointer-events-none"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-32 left-16 w-64 h-64 rounded-full bg-purple-200/20 blur-3xl pointer-events-none"
                animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
                {/* Heading */}
                <motion.div
                    className="text-center mb-12"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                >
                    <motion.div variants={headerVariants}>
                        <motion.div
                            className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-600 text-xs font-mono px-4 py-1.5 rounded-full mb-6"
                            animate={{ borderColor: ["#bfdbfe", "#93c5fd", "#bfdbfe"] }}
                            transition={{ duration: 2.5, repeat: Infinity }}
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            Available Now
                        </motion.div>
                    </motion.div>
                    <motion.h2
                        className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4"
                        variants={headerVariants}
                    >
                        Our{" "}
                        <motion.span
                            className="text-blue-600 inline-block"
                            animate={{ y: [0, -4, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        >
                            Courses
                        </motion.span>
                    </motion.h2>
                    <motion.p
                        className="text-xl text-gray-600 max-w-3xl mx-auto"
                        variants={headerVariants}
                    >
                        Explore our comprehensive courses designed to help you master in-demand skills and advance your career.
                    </motion.p>
                </motion.div>

                {/* Filters */}
                <motion.div
                    className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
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
                </motion.div>

                {/* Courses Grid */}
                {isLoading ? (
                    <motion.div
                        className="text-center text-gray-500 py-12"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <motion.div
                            className="w-12 h-12 rounded-full border-2 border-blue-600 border-t-transparent mx-auto"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        <motion.p
                            className="mt-4"
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            Loading courses...
                        </motion.p>
                    </motion.div>
                ) : filteredCourses.length === 0 ? (
                    <motion.div
                        className="text-center text-gray-500 py-12"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <p>No courses available at the moment. Please check back later!</p>
                    </motion.div>
                ) : (
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`${levelFilter}-${categoryFilter}`}
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                        >
                            {filteredCourses.map((course, index) => (
                                <motion.div
                                    key={course._id}
                                    custom={index}
                                    variants={cardVariants}
                                    whileHover={{ y: -8, scale: 1.02 }}
                                    transition={{ duration: 0.25 }}
                                    layout
                                >
                                    <AnimatedCourseCard3D>
                                        <Card className="group hover:shadow-2xl transition-all duration-300 bg-white border-0 shadow-lg overflow-hidden h-full relative">
                                            {/* Shimmer border on hover */}
                                            <motion.div
                                                className="absolute inset-0 rounded-lg border-2 border-blue-400/0 group-hover:border-blue-400/20 transition-all duration-300 pointer-events-none"
                                            />
                                            <Link to={`/programs/${course._id}`} className="block">
                                                <div className="relative h-48 w-full cursor-pointer overflow-hidden">
                                                    <motion.img
                                                        src={course.image}
                                                        alt={course.title}
                                                        className="h-full w-full object-cover"
                                                        whileHover={{ scale: 1.08 }}
                                                        transition={{ duration: 0.4, ease: "easeOut" }}
                                                    />
                                                    {/* Gradient overlay on hover */}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
                                                        <motion.div
                                                            animate={{ rotate: [0, 10, -10, 0] }}
                                                            transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                                                        >
                                                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                                        </motion.div>
                                                        <span>{course.rating}</span>
                                                    </div>
                                                </div>
                                                {/* Price */}
                                                {course.price !== undefined && (
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-2xl font-bold text-blue-600">
                                                            ₹{course.price.toLocaleString("en-IN")}
                                                        </span>
                                                        {course.originalPrice && course.originalPrice > course.price && (
                                                            <>
                                                                <span className="text-sm text-gray-400 line-through">
                                                                    ₹{course.originalPrice.toLocaleString("en-IN")}
                                                                </span>
                                                                <Badge className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full ml-auto">
                                                                    {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
                                                                </Badge>
                                                            </>
                                                        )}
                                                    </div>
                                                )}
                                                <div className="flex items-center gap-2 pt-2">
                                                    <motion.div
                                                        className="flex-1"
                                                        whileHover={{ scale: 1.03 }}
                                                        whileTap={{ scale: 0.97 }}
                                                    >
                                                        <Button
                                                            onClick={() => {
                                                                if (isInCart(course._id)) {
                                                                    navigate("/cart");
                                                                } else {
                                                                    handleAddToCart(course._id);
                                                                }
                                                            }}
                                                            className={`w-full rounded-full transition-all relative overflow-hidden ${isInCart(course._id)
                                                                ? "bg-green-600 hover:bg-green-700"
                                                                : "bg-blue-600 hover:bg-blue-700"
                                                                } text-white`}
                                                        >
                                                            <motion.div
                                                                className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0"
                                                                animate={{ x: ["-100%", "200%"] }}
                                                                transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
                                                            />
                                                            <ShoppingCart className="w-4 h-4 mr-2" />
                                                            {isInCart(course._id) ? "Go to Cart" : "Add to Cart"}
                                                        </Button>
                                                    </motion.div>
                                                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                                        <Button
                                                            onClick={() => handleToggleWishlist(course._id)}
                                                            variant="outline"
                                                            className={`px-4 rounded-full transition-all ${isInWishlist(course._id)
                                                                ? "bg-red-50 border-red-300 text-red-600 hover:bg-red-100"
                                                                : "hover:bg-gray-50"
                                                                }`}
                                                        >
                                                            <Heart
                                                                className={`w-5 h-5 transition-transform ${isInWishlist(course._id) ? "fill-red-500 text-red-500 scale-110" : ""}`}
                                                            />
                                                        </Button>
                                                    </motion.div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </AnimatedCourseCard3D>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                )}

                {/* Bottom CTA */}
                <motion.div
                    className="text-center mt-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <p className="text-gray-600 mb-6">
                        Can't decide? Get personalized course recommendations based on your career goals.
                    </p>
                    <Link to="/contact">

                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                            <Button variant="outline" className="px-8 py-3 text-lg hover:border-blue-400 hover:text-blue-600 transition-all">
                                <Sparkles className="w-4 h-4 mr-2" />
                                Get Course Recommendations
                            </Button>
                        </motion.div>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}