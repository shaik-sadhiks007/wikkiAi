import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"
import { fetchCart } from "@/redux/slices/cartSlice"
import SiteHeader from "@/components/landingpage/SiteHeader"
import SiteFooter from "@/components/landingpage/SiteFooter"
import api from "@/api/Api"
import { Loader2, Lock } from "lucide-react"

declare global {
  interface Window {
    Razorpay: any
  }
}

export default function Checkout() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { cart } = useAppSelector((state) => state.cart)
  const { user } = useAppSelector((state) => state.auth)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "India",
  })

  useEffect(() => {
    if (!user) {
      navigate("/login")
      return
    }
    dispatch(fetchCart())
    if (user.name) setFormData((prev) => ({ ...prev, name: user.name, email: user.email }))
  }, [dispatch, user, navigate])

  useEffect(() => {
    // Load Razorpay script
    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  const total = cart?.items.reduce((sum, item) => sum + (item.course?.price || 0), 0) || 0

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handlePayment = async () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.state || !formData.zipCode) {
      alert("Please fill all required fields")
      return
    }

    setLoading(true)

    try {
      // Create order
      const { data } = await api.post("/orders", {
        shippingAddress: formData,
      })

      const options = {
        key: data.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency || "INR",
        name: "WikkiAI",
        description: `Order for ${cart?.items.length || 0} course(s)`,
        order_id: data.razorpayOrderId,
        handler: async function (response: any) {
          try {
            // Verify payment
            await api.post("/orders/verify", {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              orderId: data.order.orderId,
            })

            navigate("/orders/success", { state: { orderId: data.order.orderId } })
          } catch (error) {
            console.error("Payment verification error", error)
            alert("Payment verification failed. Please contact support.")
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: "#2563eb",
        },
        modal: {
          ondismiss: function () {
            setLoading(false)
          },
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
      razorpay.on("payment.failed", function (response: any) {
        alert("Payment failed. Please try again.")
        setLoading(false)
      })
    } catch (error: any) {
      console.error("Payment error", error)
      alert(error.response?.data?.message || "Unable to process payment")
      setLoading(false)
    }
  }

  if (!cart || cart.items.length === 0) {
    return (
      <main>
        <SiteHeader />
        <section className="py-20 bg-gray-50 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="py-16 text-center">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-600 mb-6">Add courses to your cart to checkout</p>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={() => navigate("/cart")}>
                  Go to Cart
                </Button>
              </CardContent>
            </Card>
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
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Checkout</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Shipping Information</h2>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name *</label>
                        <Input
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">Email *</label>
                        <Input
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">Phone Number *</label>
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="+91 1234567890"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">Address *</label>
                      <Input
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                        placeholder="Street address"
                      />
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">City *</label>
                        <Input
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          placeholder="City"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">State *</label>
                        <Input
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                          placeholder="State"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">ZIP Code *</label>
                        <Input
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          required
                          placeholder="123456"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">Country</label>
                      <Input name="country" value={formData.country} onChange={handleInputChange} disabled />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
                  <div className="space-y-3">
                    {cart.items.map((item) => (
                      <div key={item.course._id} className="flex items-center justify-between py-3 border-b border-gray-200">
                        <div className="flex items-center gap-4">
                          <img
                            src={item.course.image || "https://via.placeholder.com/80"}
                            alt={item.course.title}
                            className="w-16 h-16 object-cover rounded"
                          />
                          <div>
                            <h3 className="font-medium text-gray-900">{item.course.title}</h3>
                            <p className="text-sm text-gray-600">{item.course.duration}</p>
                          </div>
                        </div>
                        <span className="font-semibold text-gray-900">₹{item.course.price}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card className="border-0 shadow-lg sticky top-24">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Summary</h2>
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
                    onClick={handlePayment}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock className="w-5 h-5 mr-2" />
                        Pay ₹{total}
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-gray-500 mt-4 text-center">
                    Your payment is secure and encrypted
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}

