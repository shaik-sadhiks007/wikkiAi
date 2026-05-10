import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
import { Menu, X, LogOut, ShoppingCart, Heart, Code, Package } from "lucide-react";
// import WaitlistModal from "./WaitlistModal";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { logout, fetchProfile } from "@/redux/slices/authSlice";
import { fetchCart } from "@/redux/slices/cartSlice";
import { fetchWishlist } from "@/redux/slices/wishlistSlice";

export default function SiteHeader() {
    const [isOpen, setIsOpen] = useState(false);
    // const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user, token } = useAppSelector((state) => state.auth);
    const { cart } = useAppSelector((state) => state.cart);
    const { wishlist } = useAppSelector((state) => state.wishlist);

    const close = () => setIsOpen(false);

    useEffect(() => {
        if (token && !user) {
            dispatch(fetchProfile());
        }
        if (user) {
            dispatch(fetchCart());
            dispatch(fetchWishlist());
        }
    }, [token, user, dispatch]);

    const handleLogout = () => {
        dispatch(logout());
        setShowUserMenu(false);
        navigate("/");
    };
    return (
        <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <Code className="w-6 h-6 text-blue-600" />
                        <span className="text-xl font-bold text-gray-900">WikkiAI</span>
                        {/* <Badge variant="secondary" className="bg-orange-100 text-orange-700 text-xs px-2 py-1">
                            Launching Soon
                        </Badge> */}
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link to="/programs" className="text-gray-600 hover:text-gray-900 font-medium">Programs</Link>
                        <Link to="/placements" className="text-gray-600 hover:text-gray-900 font-medium">Placements</Link>
                        <Link to="/#courses" className="text-gray-600 hover:text-gray-900 font-medium">Courses</Link>
                        <Link to="/#why-us" className="text-gray-600 hover:text-gray-900 font-medium">Why Us</Link>
                        <Link to="/#launch-updates" className="text-gray-600 hover:text-gray-900 font-medium">Our Story</Link>
                    </nav>

                    {/* Right side */}
                    <div className="flex items-center space-x-4">
                        {user && (
                            <>
                                <Link to="/cart" className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                                    <ShoppingCart className="w-5 h-5 text-gray-700" />
                                    {cart && cart.items.length > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                            {cart.items.length}
                                        </span>
                                    )}
                                </Link>
                                <Link to="/wishlist" className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                                    <Heart className="w-5 h-5 text-gray-700" />
                                    {wishlist && wishlist.courses.length > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                            {wishlist.courses.length}
                                        </span>
                                    )}
                                </Link>
                            </>
                        )}
                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                    className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-medium">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="hidden sm:inline text-sm font-medium text-gray-700">
                                        {user.name.split(" ")[0]}
                                    </span>
                                </button>
                                {showUserMenu && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                                        <div className="px-4 py-2 border-b border-gray-100">
                                            <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                            <p className="text-xs text-gray-500">{user.email}</p>
                                        </div>
                                        <Link
                                            to="/orders"
                                            onClick={() => setShowUserMenu(false)}
                                            className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                        >
                                            <Package className="w-4 h-4" />
                                            <span>My Orders</span>
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Button
                                    onClick={() => navigate("/login")}
                                    variant="outline"
                                    className="hidden sm:inline-flex text-gray-700 border-gray-300 hover:bg-gray-50"
                                >
                                    Login
                                </Button>
                                {/* <Button
                                    onClick={() => setIsWaitlistOpen(true)}
                                    className="hidden sm:inline-flex bg-blue-600 hover:bg-blue-700 text-white px-6"
                                >
                                    Join Waitlist
                                </Button> */}
                            </>
                        )}
                        {/* Mobile menu button */}
                        <button
                            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200"
                            aria-label="Open menu"
                            onClick={() => setIsOpen(true)}
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Offcanvas for mobile */}
            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-[1px] z-40"
                        onClick={close}
                    />
                    <div className="fixed top-0 right-0 h-full w-72 bg-white shadow-xl z-50 transform transition-transform duration-300 translate-x-0">
                        <div className="flex items-center justify-between px-4 h-16 border-b">
                            <Link to="/" className="flex items-center space-x-2">
                                <Code className="w-6 h-6 text-blue-600" />
                                <span className="text-lg font-semibold text-gray-900">WikkiAI</span>
                            </Link>
                            <button
                                className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-gray-100"
                                aria-label="Close menu"
                                onClick={close}
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <nav className="px-4 py-4 space-y-2">
                            <Link to="/programs" onClick={close} className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100">Programs</Link>
                            <Link to="/placements" onClick={close} className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100">Placements</Link>
                            <Link to="/#courses" onClick={close} className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100">Courses</Link>
                            <Link to="/#why-us" onClick={close} className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100">Why Us</Link>
                            <Link to="/#launch-updates" onClick={close} className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100">Our Story</Link>
                            <div className="pt-2 space-y-2">
                                {user ? (
                                    <Button
                                        onClick={() => {
                                            handleLogout();
                                            close();
                                        }}
                                        variant="outline"
                                        className="w-full text-gray-700 border-gray-300"
                                    >
                                        Logout
                                    </Button>
                                ) : (
                                    <>
                                        <Button
                                            onClick={() => {
                                                navigate("/login");
                                                close();
                                            }}
                                            variant="outline"
                                            className="w-full text-gray-700 border-gray-300"
                                        >
                                            Login
                                        </Button>
                                        {/* <Button
                                            onClick={() => {
                                                setIsWaitlistOpen(true);
                                                close();
                                            }}
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                                        >
                                            Join Waitlist
                                        </Button> */}
                                    </>
                                )}
                            </div>
                        </nav>
                    </div>
                </>
            )}

            {/* Waitlist Modal */}
            {/* <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} /> */}

            {/* Click outside to close user menu */}
            {showUserMenu && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowUserMenu(false)}
                />
            )}
        </header>
    );
}