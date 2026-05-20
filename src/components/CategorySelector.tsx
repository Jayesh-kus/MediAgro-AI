import { Leaf, Activity, Check } from 'lucide-react';
import { CategoryType } from '../contexts/AppContext';

interface CategorySelectorProps {
  selectedCategory: CategoryType;
  onSelectCategory: (category: 'plant' | 'skin') => void;
}

export function CategorySelector({ selectedCategory, onSelectCategory }: CategorySelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <button
        onClick={() => onSelectCategory('plant')}
        className={`relative p-8 rounded-2xl border-2 transition-all duration-200 ${
          selectedCategory === 'plant'
            ? 'border-green-600 bg-green-50 dark:bg-green-900/20 shadow-lg'
            : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-green-300 dark:hover:border-green-700'
        }`}
      >
        {selectedCategory === 'plant' && (
          <div className="absolute top-4 right-4 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
        )}
        <div className="flex flex-col items-center text-center">
          <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 ${
            selectedCategory === 'plant'
              ? 'bg-green-600'
              : 'bg-green-100 dark:bg-green-900/30'
          }`}>
            <Leaf className={`w-10 h-10 ${
              selectedCategory === 'plant'
                ? 'text-white'
                : 'text-green-600 dark:text-green-400'
            }`} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Plant Disease</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Detect diseases in crop leaves and get treatment recommendations
          </p>
        </div>
      </button>

      <button
        onClick={() => onSelectCategory('skin')}
        className={`relative p-8 rounded-2xl border-2 transition-all duration-200 ${
          selectedCategory === 'skin'
            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 shadow-lg'
            : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-300 dark:hover:border-blue-700'
        }`}
      >
        {selectedCategory === 'skin' && (
          <div className="absolute top-4 right-4 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
        )}
        <div className="flex flex-col items-center text-center">
          <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 ${
            selectedCategory === 'skin'
              ? 'bg-blue-600'
              : 'bg-blue-100 dark:bg-blue-900/30'
          }`}>
            <Activity className={`w-10 h-10 ${
              selectedCategory === 'skin'
                ? 'text-white'
                : 'text-blue-600 dark:text-blue-400'
            }`} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Skin Disease</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Detect common skin conditions and get health recommendations
          </p>
        </div>
      </button>
    </div>
  );
}
