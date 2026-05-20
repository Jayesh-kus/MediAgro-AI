import { Code, Database, Cpu, Users, Target, Zap } from 'lucide-react';

export function AboutPage() {
  const technologies = [
    { name: 'React', description: 'Modern frontend framework for building user interfaces' },
    { name: 'Tailwind CSS', description: 'Utility-first CSS framework for rapid UI development' },
    { name: 'Python', description: 'Backend AI processing with TensorFlow/PyTorch' },
    { name: 'Supabase', description: 'Real-time database and authentication' },
    { name: 'Deep Learning', description: 'CNN models for image classification' },
  ];

  const features = [
    {
      icon: Cpu,
      title: 'Advanced AI Models',
      description: 'Trained on thousands of images for high accuracy in disease detection',
    },
    {
      icon: Zap,
      title: 'Real-time Analysis',
      description: 'Get instant results within seconds of uploading your image',
    },
    {
      icon: Target,
      title: 'Dual Purpose',
      description: 'Detect both plant diseases and human skin conditions in one platform',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="bg-gradient-to-br from-green-100 via-blue-50 to-green-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About MediAgro AI
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            An innovative AI-powered platform designed to revolutionize disease detection in agriculture and healthcare
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Target className="w-8 h-8 text-green-600" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Project Overview</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            MediAgro AI is a final year major project that combines artificial intelligence and computer vision to address critical challenges in both agriculture and healthcare. Our platform enables farmers to quickly identify crop diseases and helps individuals detect common skin conditions at an early stage.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            By leveraging deep learning models trained on extensive datasets, we provide accurate, instant diagnoses along with comprehensive information about symptoms, causes, treatments, and prevention strategies.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 flex items-center space-x-3">
            <Code className="w-8 h-8 text-blue-600" />
            <span>Key Features</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Database className="w-8 h-8 text-green-600" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Technologies Used</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {technologies.map((tech, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{tech.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{tech.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-600">
          <div className="flex items-center space-x-3 mb-6">
            <Users className="w-8 h-8 text-blue-600" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Purpose & Impact</h2>
          </div>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">For Farmers</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Early detection of crop diseases can prevent widespread damage and crop loss. Our AI helps farmers identify issues quickly, reducing the need for costly expert consultations and enabling timely intervention.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">For Healthcare</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Many skin conditions are easier to treat when caught early. Our platform provides an accessible first-line screening tool, helping users understand when to seek professional medical advice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
