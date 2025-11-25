import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Send, CheckCircle2 } from "lucide-react";

interface WaitlistModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function WaitlistModal({ isOpen, onClose }: WaitlistModalProps) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        description: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const formDataToSend = new FormData();
            formDataToSend.append("name", formData.name);
            formDataToSend.append("email", formData.email);
            formDataToSend.append("phone", formData.phone);
            formDataToSend.append("description", formData.description);
            formDataToSend.append("_subject", "New Waitlist Signup from WikkiAI");
            formDataToSend.append("_captcha", "false");
            formDataToSend.append("_next", window.location.origin + "?success=true");

            const response = await fetch("https://formsubmit.co/ajax/support@wikkiai.com", {
                method: "POST",
                body: formDataToSend,
            });

            if (response.ok) {
                setIsSubmitting(false);
                setIsSubmitted(true);
                setFormData({ name: "", email: "", phone: "", description: "" });
                setTimeout(() => {
                    setIsSubmitted(false);
                    onClose();
                }, 2000);
            } else {
                throw new Error("Submission failed");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            setIsSubmitting(false);
            alert("There was an error submitting your form. Please try again.");
        }
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                onClick={onClose}
            />
            
            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
                    <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-gray-900">Join Waitlist</h2>
                        <button
                            onClick={onClose}
                            className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 transition-colors"
                            aria-label="Close modal"
                        >
                            <X className="w-5 h-5 text-gray-600" />
                        </button>
                    </div>

                    <div className="px-6 py-6">
                        {isSubmitted && (
                            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                                <p className="text-green-800">Thank you! We'll be in touch soon.</p>
                            </div>
                        )}

                        <form
                            action="https://formsubmit.co/support@wikkiai.com"
                            method="POST"
                            onSubmit={handleSubmit}
                            className="space-y-4"
                        >
                            <input type="hidden" name="_subject" value="New Waitlist Signup from WikkiAI" />
                            <input type="hidden" name="_captcha" value="false" />
                            <input type="hidden" name="_next" value={window.location.origin + "?success=true"} />

                            <div>
                                <label htmlFor="waitlist-name" className="block text-sm font-medium text-gray-700 mb-2">
                                    Full Name *
                                </label>
                                <Input
                                    id="waitlist-name"
                                    name="name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full"
                                    placeholder="Enter your name"
                                />
                            </div>

                            <div>
                                <label htmlFor="waitlist-email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address *
                                </label>
                                <Input
                                    id="waitlist-email"
                                    name="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full"
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div>
                                <label htmlFor="waitlist-phone" className="block text-sm font-medium text-gray-700 mb-2">
                                    Phone Number *
                                </label>
                                <Input
                                    id="waitlist-phone"
                                    name="phone"
                                    type="tel"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full"
                                    placeholder="Enter your phone number"
                                />
                            </div>

                            <div>
                                <label htmlFor="waitlist-description" className="block text-sm font-medium text-gray-700 mb-2">
                                    Description
                                </label>
                                <textarea
                                    id="waitlist-description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none"
                                    placeholder="Tell us what you're interested in..."
                                />
                            </div>

                            <div className="pt-2">
                                <Button
                                    type="submit"
                                    disabled={isSubmitting || isSubmitted}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6"
                                >
                                    {isSubmitting ? (
                                        "Submitting..."
                                    ) : isSubmitted ? (
                                        "Submitted!"
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4 mr-2" />
                                            Join Waitlist
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

