import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Users, TrendingUp, Award, Target, FileText, ArrowRight } from "lucide-react";
import SiteHeader from "@/components/landingpage/SiteHeader";
import SiteFooter from "@/components/landingpage/SiteFooter";
import { Button } from "@/components/ui/button";

export default function Placements() {
    const stats = [
        {
            icon: <TrendingUp className="w-8 h-8 text-blue-600" />,
            value: "92%",
            label: "Placement Rate",
            description: "Our students get placed in top companies",
        },
        {
            icon: <Briefcase className="w-8 h-8 text-green-600" />,
            value: "300+",
            label: "Partner Companies",
            description: "Leading tech companies hiring our graduates",
        },
        {
            icon: <Award className="w-8 h-8 text-purple-600" />,
            value: "30 LPA",
            label: "Highest Package",
            description: "Top performers securing premium offers",
        },
        {
            icon: <Users className="w-8 h-8 text-orange-600" />,
            value: "1000+",
            label: "Students Placed",
            description: "Successful career transitions",
        },
    ];

    const services = [
        {
            title: "Resume Building",
            description: "Craft a standout resume that gets you noticed by recruiters",
            icon: <FileText className="w-6 h-6 text-blue-600" />,
        },
        {
            title: "Interview Preparation",
            description: "Master technical and behavioral interviews with expert guidance",
            icon: <Users className="w-6 h-6 text-green-600" />,
        },
        {
            title: "Career Counseling",
            description: "Get personalized career advice from industry experts",
            icon: <Target className="w-6 h-6 text-purple-600" />,
        },
        {
            title: "Job Placement Support",
            description: "Direct connections with hiring managers and recruiters",
            icon: <Briefcase className="w-6 h-6 text-orange-600" />,
        },
    ];

    const process = [
        {
            step: "1",
            title: "Complete Your Course",
            description: "Finish your program with hands-on projects and assessments",
        },
        {
            step: "2",
            title: "Resume & Profile Review",
            description: "Our experts help you create an impressive resume and LinkedIn profile",
        },
        {
            step: "3",
            title: "Interview Preparation",
            description: "Practice mock interviews and get feedback to improve",
        },
        {
            step: "4",
            title: "Job Matching",
            description: "We match you with relevant opportunities from our partner companies",
        },
        {
            step: "5",
            title: "Get Placed",
            description: "Land your dream job with our ongoing support",
        },
    ];

    return (
        <main>
            <SiteHeader />
            <section className="py-20 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Hero Section */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                            Your Career <span className="text-blue-600">Success</span> is Our Mission
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            We don't just teach you skills—we help you land your dream job. Our comprehensive placement support ensures you're ready for the industry.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        {stats.map((stat, index) => (
                            <Card key={index} className="border-0 shadow-lg bg-white text-center">
                                <CardContent className="pt-6">
                                    <div className="flex justify-center mb-4">
                                        {stat.icon}
                                    </div>
                                    <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                                    <div className="text-lg font-semibold text-gray-700 mb-1">{stat.label}</div>
                                    <div className="text-sm text-gray-600">{stat.description}</div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Placement Process */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
                            Our <span className="text-blue-600">Placement Process</span>
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            A step-by-step approach to ensure your success in the job market
                        </p>
                        <div className="grid md:grid-cols-5 gap-6">
                            {process.map((item, index) => (
                                <Card key={index} className="border-0 shadow-md bg-white relative">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-600 font-bold">
                                                {item.step}
                                            </div>
                                            <CardTitle className="text-lg font-semibold text-gray-900">
                                                {item.title}
                                            </CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-gray-600">{item.description}</p>
                                    </CardContent>
                                    {index < process.length - 1 && (
                                        <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                                            <ArrowRight className="w-6 h-6 text-gray-400" />
                                        </div>
                                    )}
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
                            Placement <span className="text-blue-600">Services</span>
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            Comprehensive support to help you succeed in your job search
                        </p>
                        <div className="grid md:grid-cols-2 gap-6">
                            {services.map((service, index) => (
                                <Card key={index} className="border-0 shadow-lg bg-white">
                                    <CardContent className="pt-6">
                                        <div className="flex items-start gap-4">
                                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 flex-shrink-0">
                                                {service.icon}
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                                    {service.title}
                                                </h3>
                                                <p className="text-gray-600">{service.description}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* CTA */}
                    <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white">
                        <CardContent className="pt-12 pb-12 text-center">
                            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Career Journey?</h2>
                            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
                                Join our programs and get access to comprehensive placement support and career guidance.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a href="/programs">
                                    <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg">
                                        Explore Programs
                                    </Button>
                                </a>
                                <a href="/contact">
                                    <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg">
                                        Contact Us
                                    </Button>
                                </a>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>
            <SiteFooter />
        </main>
    );
}

