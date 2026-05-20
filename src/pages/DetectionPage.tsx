import { useState } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { useApp, AnalysisResult } from '../contexts/AppContext';
import { CategorySelector } from '../components/CategorySelector';
import { ImageUpload } from '../components/ImageUpload';
import { Loader } from '../components/Loader';
import { Toast } from '../components/Toast';

export function DetectionPage() {
  const {
    selectedCategory,
    setSelectedCategory,
    uploadedImage,
    setUploadedImage,
    setAnalysisResult,
    setCurrentPage,
    isLoading,
    setIsLoading,
  } = useApp();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);

  const handleImageSelect = (file: File, dataUrl: string) => {
    setSelectedFile(file);
    setUploadedImage(dataUrl);
    setToast({ message: 'Image uploaded successfully!', type: 'success' });
  };

  const handleClearImage = () => {
    setSelectedFile(null);
    setUploadedImage(null);
  };

  const handleAnalyze = async () => {
    if (!selectedCategory) {
      setToast({ message: 'Please select a category first', type: 'warning' });
      return;
    }

    if (!uploadedImage || !selectedFile) {
      setToast({ message: 'Please upload an image first', type: 'warning' });
      return;
    }

    setIsLoading(true);

    try {
      // Create FormData for multipart/form-data request
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('category', selectedCategory);

      // Call the backend API
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: 'Unknown error occurred' }));
        throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Create result object matching frontend structure
      const result: AnalysisResult = {
        category: data.category,
        disease: data.disease,
        confidence: data.confidence,
        symptoms: data.symptoms,
        causes: data.causes,
        treatment: data.treatment,
        prevention: data.prevention,
        imageUrl: uploadedImage, // Keep the original image URL from frontend
      };

      setAnalysisResult(result);
      setIsLoading(false);
      setCurrentPage('result');
      setToast({ message: 'Analysis completed successfully!', type: 'success' });
    } catch (error) {
      console.error('Error analyzing image:', error);
      setIsLoading(false);
      setToast({
        message: error instanceof Error ? error.message : 'Failed to analyze image. Please try again.',
        type: 'error',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 transition-colors duration-200">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 transition-colors duration-200">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Disease Detection
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Select a category and upload an image for AI-powered analysis
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Step 1: Select Category
              </h2>
              <CategorySelector
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>

            {selectedCategory && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Step 2: Upload Image
                </h2>
                <ImageUpload
                  onImageSelect={handleImageSelect}
                  selectedImage={uploadedImage}
                  onClearImage={handleClearImage}
                />
              </div>
            )}

            {uploadedImage && !isLoading && (
              <div className="flex justify-center">
                <button
                  onClick={handleAnalyze}
                  className="group px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white rounded-xl font-semibold flex items-center space-x-2 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <Send className="w-5 h-5" />
                  <span>Analyze Image</span>
                </button>
              </div>
            )}

            {isLoading && <Loader />}
          </div>
        </div>
      </div>
    </div>
  );
}
