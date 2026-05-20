import { Loader2 } from 'lucide-react';

export function Loader() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-12">
      <Loader2 className="w-12 h-12 text-green-600 animate-spin" />
      <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
        AI is analyzing the image...
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        This may take a few seconds
      </p>
    </div>
  );
}
