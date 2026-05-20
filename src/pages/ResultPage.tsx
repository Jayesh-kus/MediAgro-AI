import { ArrowLeft, Download, RotateCcw } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { ResultCard } from '../components/ResultCard';
import { Toast } from '../components/Toast';
import { useState } from 'react';

export function ResultPage() {
  const { analysisResult, setCurrentPage, setSelectedCategory, setUploadedImage, setAnalysisResult } = useApp();
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);

  if (!analysisResult) {
    return null;
  }

  const handleNewAnalysis = () => {
    setSelectedCategory(null);
    setUploadedImage(null);
    setAnalysisResult(null);
    setCurrentPage('detect');
  };

  const handleDownloadReport = () => {
    setToast({ message: 'Download feature coming soon!', type: 'success' });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 transition-colors duration-200">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </button>

        <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Analysis Results
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Detailed diagnosis and treatment recommendations
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleDownloadReport}
              className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-xl font-medium flex items-center space-x-2 transition-colors"
            >
              <Download className="w-5 h-5" />
              <span>Download Report</span>
            </button>
            <button
              onClick={handleNewAnalysis}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white rounded-xl font-medium flex items-center space-x-2 transition-all duration-200 shadow-lg"
            >
              <RotateCcw className="w-5 h-5" />
              <span>New Analysis</span>
            </button>
          </div>
        </div>

        <ResultCard result={analysisResult} />
      </div>
    </div>
  );
}
