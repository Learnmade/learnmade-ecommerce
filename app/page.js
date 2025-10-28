"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RazorpayButton from "@/components/RazorpayButton";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center text-center p-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          LearnMade E-Commerce
        </h1>
        <p className="text-gray-600 mb-8">
          Get access to exclusive courses, internships, and projects.
        </p>

        <div className="flex flex-col sm:flex-row gap-6">
          <RazorpayButton
            amount={4900}
            description="One-time Internship Access"
            label="Pay ₹49 Once"
            type="single"
          />
          <RazorpayButton
            amount={4900}
            description="Monthly Internship Subscription"
            label="Subscribe ₹49/month"
            type="subscription"
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
