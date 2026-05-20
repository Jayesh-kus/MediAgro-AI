import { createContext, useContext, useState, ReactNode } from 'react';

export type CategoryType = 'plant' | 'skin' | null;

export interface AnalysisResult {
  category: 'plant' | 'skin';
  disease: string;
  confidence: string;
  symptoms: string;
  causes: string;
  treatment: string;
  prevention: string;
  imageUrl: string;
}

interface AppContextType {
  selectedCategory: CategoryType;
  setSelectedCategory: (category: CategoryType) => void;
  uploadedImage: string | null;
  setUploadedImage: (image: string | null) => void;
  analysisResult: AnalysisResult | null;
  setAnalysisResult: (result: AnalysisResult | null) => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(false);

  return (
    <AppContext.Provider
      value={{
        selectedCategory,
        setSelectedCategory,
        uploadedImage,
        setUploadedImage,
        analysisResult,
        setAnalysisResult,
        currentPage,
        setCurrentPage,
        isLoading,
        setIsLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
