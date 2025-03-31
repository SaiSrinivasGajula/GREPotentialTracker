import { Button } from "@/components/ui/button";

interface IntroSectionProps {
  onStartAssessment: () => void;
}

export default function IntroSection({ onStartAssessment }: IntroSectionProps) {
  return (
    <section className="py-12 md:py-20 transition-all duration-500">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-dark mb-4">
            Test Your GRE Readiness - Get Your Potential Score
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Take our quick 10-question assessment to discover your estimated GRE score and study abroad potential
          </p>
          
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
            <p className="text-gray-700 mb-6">
              This mini GRE assessment will test your quantitative and verbal reasoning skills, giving you insight into your current level and how Foreign Jaoo can help you achieve your study abroad goals.
            </p>
            <Button 
              onClick={onStartAssessment}
              className="bg-primary hover:bg-blue-600 text-white font-medium py-3 px-8 rounded-md transition duration-300 ease-in-out transform hover:scale-105"
            >
              Start Assessment
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                <span className="text-primary text-xl font-bold">1</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">10-Minute Assessment</h3>
              <p className="text-gray-600">Quick questions to gauge your current GRE readiness level</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                <span className="text-primary text-xl font-bold">2</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Instant Score Estimate</h3>
              <p className="text-gray-600">Get an estimated GRE score based on your performance</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                <span className="text-primary text-xl font-bold">3</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Personalized Guidance</h3>
              <p className="text-gray-600">Receive tailored advice for your study abroad journey</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
