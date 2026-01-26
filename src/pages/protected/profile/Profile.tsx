import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SiteHeader from "@/components/landingpage/SiteHeader";
import SiteFooter from "@/components/landingpage/SiteFooter";
import { Mail, Calendar, ShoppingBag, Package, ArrowRight } from "lucide-react";
import axios from "axios";
import { useAppSelector } from "@/redux/hooks";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

interface Order {
    _id: string;
    orderId: string;
    totalAmount: number;
    status: string;
    createdAt: string;
}

export default function Profile() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { user } = useAppSelector((state) => state.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }
        fetchRecentOrders();
    }, [user, navigate]);

    const fetchRecentOrders = async () => {
        try {
            setIsLoading(true);
            const token = localStorage.getItem("token");
            const response = await axios.get(`${API_BASE_URL}/api/orders`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            // Get only the 3 most recent orders
            setOrders((response.data.orders || []).slice(0, 3));
        } catch (error) {
            console.error("Failed to fetch orders:", error);
        } finally {
            setIsLoading(false);
        }
    };

    if (!user) return null;

    const totalSpent = orders.reduce((sum, order) => sum + order.totalAmount, 0);

    return (
        <main>
            <SiteHeader />
            <section className="py-20 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-900">My Profile</h1>
                        <p className="text-gray-600 mt-2">Manage your account and view your activity</p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* User Info Card */}
                        <div className="lg:col-span-1">
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-xl font-bold text-gray-900">Account Details</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">{user.name}</p>
                                            <Badge className="mt-1 bg-green-100 text-green-700">Active</Badge>
                                        </div>
                                    </div>
                                    <div className="space-y-3 pt-4 border-t">
                                        <div className="flex items-center gap-3 text-gray-600">
                                            <Mail className="w-5 h-5" />
                                            <span className="text-sm">{user.email}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-600">
                                            <Calendar className="w-5 h-5" />
                                            <span className="text-sm">
                                                Member since {new Date().toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Stats Card */}
                            <Card className="border-0 shadow-lg mt-6">
                                <CardHeader>
                                    <CardTitle className="text-xl font-bold text-gray-900">Statistics</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                                        <div className="flex items-center gap-2">
                                            <ShoppingBag className="w-5 h-5 text-blue-600" />
                                            <span className="text-gray-700">Total Orders</span>
                                        </div>
                                        <span className="font-bold text-gray-900">{orders.length}</span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                                        <div className="flex items-center gap-2">
                                            <Package className="w-5 h-5 text-green-600" />
                                            <span className="text-gray-700">Total Spent</span>
                                        </div>
                                        <span className="font-bold text-gray-900">₹{totalSpent}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Recent Orders */}
                        <div className="lg:col-span-2">
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-xl font-bold text-gray-900">Recent Orders</CardTitle>
                                        <Link to="/orders">
                                            <Button variant="outline" size="sm">
                                                View All
                                                <ArrowRight className="w-4 h-4 ml-2" />
                                            </Button>
                                        </Link>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    {isLoading ? (
                                        <div className="text-center py-12">
                                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                                            <p className="text-gray-600">Loading orders...</p>
                                        </div>
                                    ) : orders.length === 0 ? (
                                        <div className="text-center py-12">
                                            <Package className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                                            <p className="text-gray-600 mb-4">No orders yet</p>
                                            <Link to="/programs">
                                                <Button className="bg-blue-600 hover:bg-blue-700">Browse Courses</Button>
                                            </Link>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {orders.map((order) => (
                                                <div
                                                    key={order._id}
                                                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                                                >
                                                    <div>
                                                        <p className="font-semibold text-gray-900">Order #{order.orderId}</p>
                                                        <p className="text-sm text-gray-600">
                                                            {new Date(order.createdAt).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="font-bold text-gray-900">₹{order.totalAmount}</p>
                                                        <Badge
                                                            className={
                                                                order.status === "completed"
                                                                    ? "bg-green-100 text-green-700"
                                                                    : "bg-yellow-100 text-yellow-700"
                                                            }
                                                        >
                                                            {order.status}
                                                        </Badge>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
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
