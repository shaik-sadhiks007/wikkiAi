import { useLocation, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SiteHeader from "@/components/landingpage/SiteHeader"
import SiteFooter from "@/components/landingpage/SiteFooter"
import { CheckCircle2, ArrowRight } from "lucide-react"

export default function OrderSuccess() {
  const location = useLocation()
  const orderId = location.state?.orderId || "N/A"

  return (
    <main>
      <SiteHeader />
      <section className="py-20 bg-gray-50 min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <div className="mb-6">
                <CheckCircle2 className="w-20 h-20 text-green-600 mx-auto" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Placed Successfully!</h1>
              <p className="text-gray-600 mb-2">
                Thank you for your purchase. Your order has been confirmed.
              </p>
              <p className="text-sm text-gray-500 mb-8">
                Order ID: <span className="font-mono font-semibold">{orderId}</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/programs">
                  <Button variant="outline" className="w-full sm:w-auto">
                    Continue Shopping
                  </Button>
                </Link>
                <Link to="/">
                  <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                    Go to Home
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}

