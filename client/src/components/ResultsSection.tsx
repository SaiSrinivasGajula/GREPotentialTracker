import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function ResultsSection() {
  return (
    <section className="py-12 bg-gray-50 transition-all duration-500">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-8 w-8 text-secondary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Thank You!</h2>
            <p className="text-lg text-gray-700 mb-6">
              We've sent your estimated GRE score to your email.
            </p>
            
            <div className="p-6 bg-blue-50 rounded-lg mb-8">
              <p className="text-gray-700">
                Our admissions advisors will review your results and may contact you with personalized recommendations for your study abroad journey. Check your inbox for more information about improving your GRE score and exploring study options that match your profile.
              </p>
            </div>
            
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
              <Button 
                className="flex-1 bg-primary hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-md transition duration-300 ease-in-out"
              >
                Explore Study Destinations
              </Button>
              <Button 
                variant="outline"
                className="flex-1 border border-primary text-primary hover:bg-blue-50 font-medium py-3 px-6 rounded-md transition duration-300 ease-in-out"
              >
                Book a Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
