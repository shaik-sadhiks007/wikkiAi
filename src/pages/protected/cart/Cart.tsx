import { useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"
import { fetchCart, removeFromCart } from "@/redux/slices/cartSlice"
import SiteHeader from "@/components/landingpage/SiteHeader"
import SiteFooter from "@/components/landingpage/SiteFooter"
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react"

export default function Cart() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { cart, status } = useAppSelector((state) => state.cart)
  const { user } = useAppSelector((state) => state.auth)

  useEffect(() => {
    if (!user) {
      navigate("/login")
      return
    }
    dispatch(fetchCart())
  }, [dispatch, user, navigate])

  const handleRemove = (courseId: string) => {
    dispatch(removeFromCart(courseId))
  }

  const total = cart?.items.reduce((sum, item) => sum + (item.course?.price || 0), 0) || 0

  if (status === "loading") {
    return (
      <main>
        <SiteHeader />
        <section className="py-20 bg-gray-50 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">Loading...</div>
          </div>
        </section>
        <SiteFooter />
      </main>
    )
  }

  return (
    <main>
      <SiteHeader />
      <section className="py-20 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

          {!cart || cart.items.length === 0 ? (
            <Card className="border-0 shadow-lg">
              <CardContent className="py-16 text-center">
                <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-600 mb-6">Start adding courses to your cart!</p>
                <Link to="/programs">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    Browse Courses
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {cart.items.map((item) => (
                  <Card key={item.course._id} className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <img
                          src={item.course.image || "https://via.placeholder.com/150"}
                          alt={item.course.title}
                          className="w-32 h-32 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            {item.course.title}
                          </h3>
                          <p className="text-gray-600 mb-4 line-clamp-2">
                            {item.course.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span>{item.course.level}</span>
                              <span>{item.course.duration}</span>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-xl font-bold text-gray-900">
                                ₹{item.course.price}
                              </span>
                              {item.course.originalPrice && (
                                <span className="text-sm text-gray-500 line-through">
                                  ₹{item.course.originalPrice}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          onClick={() => handleRemove(item.course._id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="lg:col-span-1">
                <Card className="border-0 shadow-lg sticky top-24">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>₹{total}</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Tax</span>
                        <span>₹0</span>
                      </div>
                      <div className="border-t border-gray-200 pt-3 flex justify-between">
                        <span className="text-lg font-semibold text-gray-900">Total</span>
                        <span className="text-lg font-semibold text-gray-900">₹{total}</span>
                      </div>
                    </div>
                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg"
                      onClick={() => navigate("/checkout")}
                    >
                      Proceed to Checkout
                    </Button>
                    <Link to="/programs">
                      <Button variant="outline" className="w-full mt-3">
                        Continue Shopping
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}

