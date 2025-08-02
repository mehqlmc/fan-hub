import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle, Check } from "lucide-react";
import image1 from "@assets/Screenshot_20250802aaa_125254_Gallery_1754119591693.jpg";
import image2 from "@assets/IMbbbbG-20250802-WA0014_1754119591693.jpg";
import image3 from "@assets/IMG-20250802-WA0bbb015_1754119591694.jpg";
import image4 from "@assets/IMG-202508ffffd02-WA0017_1754119591694.jpg";
import image5 from "@assets/IMG-20250802fff-WA0019_1754119591695.jpg";
import image6 from "@assets/IMG-2025080fff2-WA0023_1754119591695.jpg";

const verificationImages = [
  { id: 1, src: image1, alt: "Image 1" },
  { id: 2, src: image2, alt: "Image 2" },
  { id: 3, src: image3, alt: "Image 3" },
  { id: 4, src: image4, alt: "Image 4" },
  { id: 5, src: image5, alt: "Image 5" },
  { id: 6, src: image6, alt: "Image 6" },
  { id: 7, src: image1, alt: "Image 7" },
  { id: 8, src: image2, alt: "Image 8" },
  { id: 9, src: image3, alt: "Image 9" },
];

export default function Verification() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<'question' | 'selection'>('question');
  const [selectedImages, setSelectedImages] = useState<number[]>([]);

  const handleConfirmStraight = () => {
    setStep('selection');
  };

  const handleExit = () => {
    window.location.href = "https://google.com";
  };

  const handleImageClick = (imageId: number) => {
    if (selectedImages.includes(imageId)) {
      setSelectedImages(selectedImages.filter(id => id !== imageId));
    } else if (selectedImages.length < 3) {
      setSelectedImages([...selectedImages, imageId]);
    }
  };

  const handleCompleteVerification = () => {
    if (selectedImages.length === 3) {
      setTimeout(() => {
        setLocation("/gallery");
      }, 300);
    }
  };

  if (step === 'question') {
    return (
      <div className="page-transition min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="mx-auto h-16 w-16 of-gradient rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl font-bold">OF</span>
            </div>
            <h2 className="mt-6 text-3xl font-bold text-gray-900">Verification</h2>
            <p className="mt-2 text-sm text-gray-600">Please answer to continue</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
            <div className="text-center">
              <div className="mx-auto h-20 w-20 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">ARE YOU STRAIGHT, CLICK THE PHOTOS WHICH ARE HOT🔥</h3>
            </div>

            <div className="space-y-4">
              <Button 
                onClick={handleConfirmStraight}
                className="w-full py-3 px-4 of-gradient of-gradient-hover text-white font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 shadow-lg hover:shadow-xl"
              >
                Yes - Show Photos
              </Button>
              <Button 
                onClick={handleExit}
                variant="outline"
                className="w-full py-3 px-4 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 transition duration-200"
              >
                No - Exit
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-transition min-h-screen flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 of-gradient rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white text-2xl font-bold">OF</span>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">Select 3 Hot Photos 🔥</h2>
          <p className="mt-2 text-sm text-gray-600">
            Choose exactly 3 photos ({selectedImages.length}/3 selected)
          </p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* 16:9 aspect ratio container for 3x3 grid */}
          <div className="w-full aspect-video bg-gray-100 rounded-xl p-4">
            <div className="grid grid-cols-3 gap-4 h-full">
              {verificationImages.map((image) => (
                <div
                  key={image.id}
                  className={`relative aspect-square cursor-pointer rounded-lg overflow-hidden transition-all duration-200 ${
                    selectedImages.includes(image.id)
                      ? 'ring-4 ring-blue-500 scale-95'
                      : 'hover:scale-105 hover:shadow-lg'
                  }`}
                  onClick={() => handleImageClick(image.id)}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  {selectedImages.includes(image.id) && (
                    <div className="absolute inset-0 bg-blue-500 bg-opacity-30 flex items-center justify-center">
                      <div className="bg-blue-500 rounded-full p-2">
                        <Check className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Button
              onClick={handleCompleteVerification}
              disabled={selectedImages.length !== 3}
              className="px-8 py-3 of-gradient of-gradient-hover text-white font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue to Gallery
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
