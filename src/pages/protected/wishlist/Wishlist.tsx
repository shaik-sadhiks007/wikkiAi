import { useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"
import { addToCart } from "@/redux/slices/cartSlice"
import { fetchWishlist, removeFromWishlist } from "@/redux/slices/wishlistSlice"
import SiteHeader from "@/components/landingpage/SiteHeader"
import SiteFooter from "@/components/landingpage/SiteFooter"
import { Heart, ShoppingCart, Clock, Star, ArrowRight } from "lucide-react"

export default function Wishlist() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { wishlist, status } = useAppSelector((state) => state.wishlist)
  const { user } = useAppSelector((state) => state.auth)

  useEffect(() => {
    if (!user) {
      navigate("/login")
      return
    }
    dispatch(fetchWishlist())
  }, [dispatch, user, navigate])

  const handleRemove = (courseId: string) => {
    dispatch(removeFromWishlist(courseId))
  }

  const handleAddToCart = (courseId: string) => {
    dispatch(addToCart(courseId))
  }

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
          <h1 className="text-4xl font-bold text-gray-900 mb-8">My Wishlist</h1>

          {!wishlist || wishlist.courses.length === 0 ? (
            <Card className="border-0 shadow-lg">
              <CardContent className="py-16 text-center">
                <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your wishlist is empty</h2>
                <p className="text-gray-600 mb-6">Start adding courses to your wishlist!</p>
                <Link to="/programs">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    Browse Courses
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlist.courses.map((item) => (
                <Card key={item.course._id} className="border-0 shadow-lg group hover:shadow-xl transition-all">
                  <div className="relative h-48 w-full">
                    <img
                      src={item.course.image || "https://via.placeholder.com/400"}
                      alt={item.course.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                      <Badge className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                        {item.course.level}
                      </Badge>
                      <Badge className="bg-white/90 text-gray-800 text-xs px-2 py-1 rounded-full shadow">
                        {item.course.category}
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleRemove(item.course._id)}
                      className="absolute top-3 right-3 bg-white/90 hover:bg-white"
                    >
                      <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                    </Button>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {item.course.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{item.course.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{item.course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>4.5</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-gray-900">₹{item.course.price}</span>
                      {item.course.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ₹{item.course.originalPrice}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => handleAddToCart(item.course._id)}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Link to={`/programs/${item.course._id}`} className="flex-1">
                        <Button variant="outline" className="w-full">
                          View Details
                        </Button>
                      </Link>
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
  )
}

