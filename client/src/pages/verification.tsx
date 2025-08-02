import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function Verification() {
  const [, setLocation] = useLocation();

  const handleAgeConfirmation = () => {
    setTimeout(() => {
      setLocation("/gallery");
    }, 300);
  };

  const handleExit = () => {
    window.location.href = "https://google.com";
  };

  return (
    <div className="page-transition min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 of-gradient rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white text-2xl font-bold">OF</span>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">Age Verification</h2>
          <p className="mt-2 text-sm text-gray-600">Please confirm you are 18 years or older</p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
          <div className="text-center">
            <div className="mx-auto h-20 w-20 bg-blue-50 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-10 w-10 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Content Verification Required</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              This platform contains adult content and requires users to be 18 years or older. 
              By continuing, you confirm that you meet this requirement and agree to our terms of service.
            </p>
          </div>

          <div className="space-y-4">
            <Button 
              onClick={handleAgeConfirmation}
              className="w-full py-3 px-4 of-gradient of-gradient-hover text-white font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 shadow-lg hover:shadow-xl"
            >
              I am 18+ years old - Continue
            </Button>
            <Button 
              onClick={handleExit}
              variant="outline"
              className="w-full py-3 px-4 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 transition duration-200"
            >
              I am under 18 - Exit
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
