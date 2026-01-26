import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SiteHeader from "@/components/landingpage/SiteHeader";
import SiteFooter from "@/components/landingpage/SiteFooter";
import { Package, Calendar, CheckCircle, XCircle, Clock } from "lucide-react";
import api from "@/api/Api";
import { useAppSelector } from "@/redux/hooks";
import { useNavigate } from "react-router-dom";

interface Course {
    _id: string;
    title: string;
    price: number;
}

interface Order {
    _id: string;
    orderId: string;
    courses: Array<{
        course: Course;
        price: number;
    }>;
    totalAmount: number;
    status: string;
    paymentStatus: string;
    createdAt: string;
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
    shippingAddress?: {
        name?: string;
        email?: string;
        phone?: string;
        address?: string;
        city?: string;
        state?: string;
        zipCode?: string;
        country?: string;
    };
}

export default function Orders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
    const { user } = useAppSelector((state) => state.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }
        fetchOrders();
    }, [user, navigate]);

    const fetchOrders = async () => {
        try {
            setIsLoading(true);
            const response = await api.get("/orders");
            setOrders(response.data.orders || []);
        } catch (error) {
            console.error("Failed to fetch orders:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusBadge = (status: string) => {
        const variants: Record<string, { color: string; icon: any }> = {
            completed: { color: "bg-green-100 text-green-700", icon: CheckCircle },
            pending: { color: "bg-yellow-100 text-yellow-700", icon: Clock },
            failed: { color: "bg-red-100 text-red-700", icon: XCircle },
        };
        const variant = variants[status] || variants.pending;
        const Icon = variant.icon;
        return (
            <Badge className={`${variant.color} flex items-center gap-1`}>
                <Icon className="w-3 h-3" />
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </Badge>
        );
    };

    return (
        <main>
            <SiteHeader />
            <section className="py-20 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-900">My Orders</h1>
                        <p className="text-gray-600 mt-2">View and track all your course purchases</p>
                    </div>

                    {isLoading ? (
                        <div className="text-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                            <p className="text-gray-600">Loading your orders...</p>
                        </div>
                    ) : orders.length === 0 ? (
                        <Card className="border-0 shadow-lg text-center py-12">
                            <CardContent>
                                <Package className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h3>
                                <p className="text-gray-600 mb-6">Start learning by purchasing your first course!</p>
                                <Link to="/programs">
                                    <Button className="bg-blue-600 hover:bg-blue-700">Browse Courses</Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-6">
                            {orders.map((order) => (
                                <Card key={order._id} className="border-0 shadow-lg">
                                    <CardHeader className="bg-gray-50">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <CardTitle className="text-lg font-semibold text-gray-900">
                                                    Order #{order.orderId}
                                                </CardTitle>
                                                <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                                                    <Calendar className="w-4 h-4" />
                                                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                                                        year: "numeric",
                                                        month: "long",
                                                        day: "numeric",
                                                    })}
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="flex items-center gap-2 mb-2">
                                                    {getStatusBadge(order.status)}
                                                    {getStatusBadge(order.paymentStatus)}
                                                </div>
                                                <p className="text-2xl font-bold text-gray-900">₹{order.totalAmount}</p>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="pt-6">
                                        <div className="space-y-4">
                                            <div>
                                                <h4 className="font-semibold text-gray-900 mb-3">Courses Purchased:</h4>
                                                <div className="space-y-2">
                                                    {order.courses.map((item, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <Package className="w-5 h-5 text-blue-600" />
                                                                <span className="text-gray-900">{item.course.title}</span>
                                                            </div>
                                                            <span className="font-semibold text-gray-900">₹{item.price}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* View Details Button */}
                                            <button
                                                onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                                                className="w-full mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
                                            >
                                                {expandedOrder === order._id ? "Hide Details" : "View Details"}
                                            </button>

                                            {/* Expanded Details */}
                                            {expandedOrder === order._id && (
                                                <div className="mt-4 pt-4 border-t space-y-4">
                                                    {/* Shipping Address */}
                                                    {order.shippingAddress && (
                                                        <div>
                                                            <h4 className="font-semibold text-gray-900 mb-2">Shipping Address:</h4>
                                                            <div className="bg-gray-50 p-4 rounded-lg space-y-1 text-sm text-gray-700">
                                                                {order.shippingAddress.name && <p><span className="font-medium text-gray-900">Name:</span> {order.shippingAddress.name}</p>}
                                                                {order.shippingAddress.email && <p><span className="font-medium text-gray-900">Email:</span> {order.shippingAddress.email}</p>}
                                                                {order.shippingAddress.phone && <p><span className="font-medium text-gray-900">Phone:</span> {order.shippingAddress.phone}</p>}
                                                                {order.shippingAddress.address && <p><span className="font-medium text-gray-900">Address:</span> {order.shippingAddress.address}</p>}
                                                                <p>
                                                                    {order.shippingAddress.city && `${order.shippingAddress.city}, `}
                                                                    {order.shippingAddress.state && `${order.shippingAddress.state} `}
                                                                    {order.shippingAddress.zipCode && `${order.shippingAddress.zipCode}`}
                                                                </p>
                                                                {order.shippingAddress.country && <p><span className="font-medium text-gray-900">Country:</span> {order.shippingAddress.country}</p>}
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Payment Details */}
                                                    <div>
                                                        <h4 className="font-semibold text-gray-900 mb-2">Payment Details:</h4>
                                                        <div className="bg-gray-50 p-4 rounded-lg space-y-1 text-sm text-gray-700">
                                                            {order.razorpayOrderId && (
                                                                <p><span className="font-medium text-gray-900">Order ID:</span> {order.razorpayOrderId}</p>
                                                            )}
                                                            {order.razorpayPaymentId && (
                                                                <p><span className="font-medium text-gray-900">Payment ID:</span> {order.razorpayPaymentId}</p>
                                                            )}
                                                            <p><span className="font-medium text-gray-900">Total Amount:</span> ₹{order.totalAmount}</p>
                                                            <p className="flex items-center gap-2">
                                                                <span className="font-medium text-gray-900">Order Status:</span>
                                                                {getStatusBadge(order.status)}
                                                            </p>
                                                            <p className="flex items-center gap-2">
                                                                <span className="font-medium text-gray-900">Payment Status:</span>
                                                                {getStatusBadge(order.paymentStatus)}
                                                            </p>
                                                            <p><span className="font-medium text-gray-900">Order Date:</span> {new Date(order.createdAt).toLocaleString()}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </section>
            <SiteFooter />
        </main>
    );
}
