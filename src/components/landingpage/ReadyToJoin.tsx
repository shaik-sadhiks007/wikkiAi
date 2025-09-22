import { Button } from "@/components/ui/button"


export default function ReadyToJoin() {
    return (
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Transform Tech Education in India?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">We're on a mission to make world-class tech education accessible to every Indian student. Join us in this journey.</p>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all duration-200 font-semibold">Be Part of Our Story</Button>
        </div>
    )
}