import { AlertCircle, FileText, Activity, Shield, Lightbulb, CheckCircle } from 'lucide-react';
import { AnalysisResult } from '../contexts/AppContext';

interface ResultCardProps {
  result: AnalysisResult;
}

export function ResultCard({ result }: ResultCardProps) {
  const categoryColor = result.category === 'plant' ? 'green' : 'blue';

  const sections = [
    {
      icon: AlertCircle,
      title: 'Symptoms',
      content: result.symptoms,
      color: 'red',
    },
    {
      icon: FileText,
      title: 'Causes',
      content: result.causes,
      color: 'yellow',
    },
    {
      icon: Activity,
      title: 'Treatment',
      content: result.treatment,
      color: categoryColor,
    },
    {
      icon: Shield,
      title: 'Prevention',
      content: result.prevention,
      color: 'purple',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 border border-gray-200 dark:border-gray-600">
        <div className="flex items-center space-x-3 mb-4">
          <div className={`px-4 py-1 bg-${categoryColor}-100 dark:bg-${categoryColor}-900/30 rounded-full`}>
            <span className={`text-sm font-semibold text-${categoryColor}-700 dark:text-${categoryColor}-300 uppercase`}>
              {result.category} Disease
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Confidence: {result.confidence}
            </span>
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {result.disease}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="order-2 md:order-1">
            <div className="space-y-4">
              {sections.map((section, index) => {
                const Icon = section.icon;
                return (
                  <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`w-10 h-10 bg-${section.color}-100 dark:bg-${section.color}-900/30 rounded-lg flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 text-${section.color}-600 dark:text-${section.color}-400`} />
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{section.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="sticky top-24">
              <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700">
                <img
                  src={result.imageUrl}
                  alt="Analyzed"
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Analyzed Image</p>
                </div>
              </div>

              <div className="mt-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                <div className="flex items-start space-x-3">
                  <Lightbulb className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900 dark:text-blue-200 mb-1">
                      Disclaimer
                    </p>
                    <p className="text-xs text-blue-700 dark:text-blue-300">
                      This is an AI-generated diagnosis. Please consult with a professional for accurate treatment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
