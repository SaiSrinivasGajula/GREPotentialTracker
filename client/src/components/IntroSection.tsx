import { Button } from "@/components/ui/button";

interface IntroSectionProps {
  onStartAssessment: () => void;
}

export default function IntroSection({ onStartAssessment }: IntroSectionProps) {
  return (
    <section className="py-12 md:py-20 transition-all duration-500 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-700">
              Predict Your GRE Score in 5 Minutes
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Take our quick assessment to see your potential GRE score out of 340
            </p>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Understanding your baseline GRE score can help you create an effective study plan and set realistic goals for your study abroad journey.
            </p>
            <p className="mt-6 text-sm font-semibold text-primary">
              Helping 500+ students achieve their study abroad dreams
            </p>
          </div>
          
          <div className="bg-white rounded-xl shadow-xl p-8 mb-12 border border-gray-100">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0 md:mr-8 md:w-2/3">
                <h2 className="text-2xl font-semibold mb-4 text-gray-800">Get your personalized GRE score estimate</h2>
                <p className="text-gray-600 mb-4">
                  This mini GRE assessment will test your quantitative and verbal reasoning skills, giving you insight into your current level and how Foreign Jaoo can help you achieve your study abroad goals.
                </p>
                <ul className="mb-6 space-y-2">
                  <li className="flex items-center text-gray-700">
                    <span className="mr-2 text-primary">✓</span> Only 10 questions (5 min)
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="mr-2 text-primary">✓</span> Instant score calculation
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="mr-2 text-primary">✓</span> Results sent to your email
                  </li>
                </ul>
              </div>
              <div className="md:w-1/3 flex justify-center">
                <Button 
                  onClick={onStartAssessment}
                  className="bg-primary hover:bg-primary/90 text-white font-medium py-6 px-10 rounded-lg text-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  Start Quiz
                </Button>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-5">
                <span className="text-primary text-xl font-bold">1</span>
              </div>
              <h3 className="font-semibold text-xl mb-3 text-gray-800">Quick Assessment</h3>
              <p className="text-gray-600">Complete 10 questions to gauge your current GRE readiness level in just a few minutes</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-5">
                <span className="text-primary text-xl font-bold">2</span>
              </div>
              <h3 className="font-semibold text-xl mb-3 text-gray-800">Instant Score Estimate</h3>
              <p className="text-gray-600">Get an estimated GRE score based on your performance out of a total 340 points</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-5">
                <span className="text-primary text-xl font-bold">3</span>
              </div>
              <h3 className="font-semibold text-xl mb-3 text-gray-800">Expert Guidance</h3>
              <p className="text-gray-600">Receive personalized advice from our advisors to boost your study abroad journey</p>
            </div>
          </div>
          
          {/* Prominent centered button */}
          <div className="text-center mt-12">
            <Button 
              onClick={onStartAssessment}
              className="bg-primary hover:bg-primary/90 text-white font-medium py-5 px-10 rounded-lg text-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 mx-auto"
            >
              Start Quiz
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
