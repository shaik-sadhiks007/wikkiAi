import { Button } from "@/components/ui/button";

export default function WaitList() {
  return (
    <>
      <div className="bg-blue-50 rounded-2xl p-8 max-w-2xl mx-auto text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          Be the First to Know
        </h3>
        <p className="text-gray-600 mb-6">
          Join our waitlist to get early access, special launch pricing, and
          exclusive updates.
        </p>
        <Button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-bl`ue-700 transition-colors font-semibold">
          Join Waitlist Now
        </Button>
      </div>
    </>
  );
}
